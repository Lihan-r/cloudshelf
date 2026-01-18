package com.lihanrashid.cloudshelfapi.service;


import com.lihanrashid.cloudshelfapi.document.ProfileDocument;
import com.lihanrashid.cloudshelfapi.dto.ProfileDTO;
import com.lihanrashid.cloudshelfapi.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
@RequiredArgsConstructor

public class ProfileService {

    private final ProfileRepository profileRepository;

    public ProfileDTO createProfile(ProfileDTO profileDTO){

        ProfileDocument profile = ProfileDocument.builder()
                .clerkId(profileDTO.getClerkId())
                .email(profileDTO.getEmail())
                .firstName(profileDTO.getFirstName())
                .lastName(profileDTO.getLastName())
                .photoUrl(profileDTO.getPhotoUrl())
                .Credit(5)
                .createdAt(Instant.now())
                .build();
        profile = profileRepository.save(profile);

        return ProfileDTO.builder()
                .id(profile.getId())
                .clerkId(profile.getClerkId())
                .email(profile.getEmail())
                .firstName(profile.getFirstName())
                .lastName(profile.getLastName())
                .photoUrl(profile.getPhotoUrl())
                .Credit(profile.getCredit())
                .createdAt(profile.getCreatedAt())
                .build();
    }
}
