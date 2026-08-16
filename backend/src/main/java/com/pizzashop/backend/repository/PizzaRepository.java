package com.pizzashop.backend.repository;

import com.pizzashop.backend.entity.Pizza;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PizzaRepository extends JpaRepository<Pizza, Long> {
    // Spring Data JPA automatically provides:
    // - findAll()
    // - findById(id)
    // - save(pizza)
    // - deleteById(id)
    // - count()
    // ... and more!
}