package com.example.tasks;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "PROJETO")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Projeto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(name = "NOME", nullable = false)
    private String nome;
}