package com.pizzashop.backend.controller;

import com.pizzashop.backend.entity.Pizza;
import com.pizzashop.backend.repository.PizzaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pizzas")
@CrossOrigin(origins = "*")
public class PizzaController {

    @Autowired
    private PizzaRepository pizzaRepository;

    // GET /api/pizzas - Get all pizzas
    @GetMapping
    public List<Pizza> getAllPizzas() {
        return pizzaRepository.findAll();
    }

    // POST /api/pizzas - Add a new pizza
    @PostMapping
    public Pizza addPizza(@RequestBody Pizza pizza) {
        return pizzaRepository.save(pizza);
    }

    // DELETE /api/pizzas/{id} - Delete a pizza
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePizza(@PathVariable Long id) {
        if (pizzaRepository.existsById(id)) {
            pizzaRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}