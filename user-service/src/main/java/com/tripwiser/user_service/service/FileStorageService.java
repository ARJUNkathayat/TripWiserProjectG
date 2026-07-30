package com.tripwiser.user_service.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

/**
 * Service for handling file uploads for business registration.
 * Stores files locally in a configurable directory. For production,
 * swap this implementation with S3/Cloudinary/GCS.
 */
@Service
public class FileStorageService {

    private final Path uploadDir;

    /** Allowed image MIME types */
    private static final List<String> ALLOWED_IMAGE_TYPES = Arrays.asList(
            "image/jpeg", "image/png", "image/webp", "image/jpg"
    );

    /** Allowed document MIME types */
    private static final List<String> ALLOWED_DOCUMENT_TYPES = Arrays.asList(
            "image/jpeg", "image/png", "image/webp", "image/jpg",
            "application/pdf"
    );

    /** Maximum file size: 5MB */
    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;

    public FileStorageService(@Value("${file.upload-dir:uploads}") String uploadDirPath) {
        this.uploadDir = Paths.get(uploadDirPath).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.uploadDir);
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory: " + uploadDirPath, e);
        }
    }

    /**
     * Store a file in the specified subfolder.
     * @param file the uploaded file
     * @param subFolder subfolder within uploads (e.g., "logos", "documents")
     * @return the relative path to the stored file (e.g., "logos/uuid_filename.jpg")
     */
    public String storeFile(MultipartFile file, String subFolder) {
        validateFile(file, subFolder);

        try {
            Path targetDir = this.uploadDir.resolve(subFolder);
            Files.createDirectories(targetDir);

            // Generate unique filename to prevent collisions
            String originalName = file.getOriginalFilename();
            String safeName = (originalName != null) ? originalName.replaceAll("[^a-zA-Z0-9._-]", "_") : "file";
            String uniqueName = UUID.randomUUID().toString().substring(0, 8) + "_" + safeName;

            Path targetPath = targetDir.resolve(uniqueName);
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

            return subFolder + "/" + uniqueName;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file: " + e.getMessage(), e);
        }
    }

    /**
     * Get the full path to a stored file.
     */
    public Path getFilePath(String relativePath) {
        return this.uploadDir.resolve(relativePath).normalize();
    }

    /**
     * Validate file type and size.
     */
    private void validateFile(MultipartFile file, String subFolder) {
        if (file == null || file.isEmpty()) {
            throw new RuntimeException("File is empty or null");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new RuntimeException("File size exceeds maximum limit of 5MB");
        }

        String contentType = file.getContentType();

        // Documents folder allows PDFs, others only allow images
        if ("documents".equals(subFolder) || "identity".equals(subFolder)) {
            if (contentType == null || !ALLOWED_DOCUMENT_TYPES.contains(contentType.toLowerCase())) {
                throw new RuntimeException("Invalid file type. Allowed: JPEG, PNG, WebP, PDF");
            }
        } else {
            if (contentType == null || !ALLOWED_IMAGE_TYPES.contains(contentType.toLowerCase())) {
                throw new RuntimeException("Invalid file type. Allowed: JPEG, PNG, WebP");
            }
        }
    }
}
