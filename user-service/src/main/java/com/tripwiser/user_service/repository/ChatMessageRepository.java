package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.ChatMessage;

import java.util.List;

public interface ChatMessageRepository extends MongoRepository<ChatMessage, String> {
    List<ChatMessage> findBySenderIdAndReceiverIdOrSenderIdAndReceiverIdOrderByCreatedAtAsc(
            String senderId1, String receiverId1, String senderId2, String receiverId2
    );
    long countByReceiverIdAndReadFalse(String receiverId);
}
