package com.example.tasks;

import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/tarefas")
public class TarefaController {

    private final TarefaRepository tarefaRepository;
    private final ProjetoRepository projetoRepository;

    public TarefaController(TarefaRepository tarefaRepository, ProjetoRepository projetoRepository) {
        this.tarefaRepository = tarefaRepository;
        this.projetoRepository = projetoRepository;
    }

    @GetMapping
    public Page<TarefaResponse> list(
            @RequestParam(required = false) Long idProjeto,
            @PageableDefault(sort = "dataCriacao", direction = Sort.Direction.DESC) Pageable pageable
    ){
        Page<Tarefa> page = (idProjeto == null)
                ? tarefaRepository.findAll(pageable)
                : tarefaRepository.findByProjetoId(idProjeto, pageable);
        return page.map(TarefaResponse::from);
    }

    @PostMapping
    public TarefaResponse create(@Valid @RequestBody TarefaRequest req){
        Projeto projeto = projetoRepository.findById(req.idProjeto())
                .orElseThrow(() -> new IllegalArgumentException("Projeto não encontrado: " + req.idProjeto()));
        Tarefa t = Tarefa.builder()
                .titulo(req.titulo())
                .descricao(req.descricao())
                .status(req.status())
                .dataCriacao(LocalDateTime.now())
                .projeto(projeto)
                .build();
        return TarefaResponse.from(tarefaRepository.save(t));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        tarefaRepository.deleteById(id);
    }
}