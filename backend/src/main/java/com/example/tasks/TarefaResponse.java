package com.example.tasks;

import java.time.LocalDateTime;

public record TarefaResponse(
    Long id,
    String titulo,
    String descricao,
    String status,
    LocalDateTime dataCriacao,
    Long idProjeto,
    String nomeProjeto
) {
    public static TarefaResponse from(Tarefa t){
        return new TarefaResponse(
            t.getId(),
            t.getTitulo(),
            t.getDescricao(),
            t.getStatus(),
            t.getDataCriacao(),
            t.getProjeto().getId(),
            t.getProjeto().getNome()
        );
    }
}