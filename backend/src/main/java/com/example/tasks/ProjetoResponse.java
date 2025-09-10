package com.example.tasks;

public record ProjetoResponse(Long id, String nome) {
    public static ProjetoResponse from(Projeto p){ return new ProjetoResponse(p.getId(), p.getNome()); }
}