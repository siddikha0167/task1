package com.example.Construction_Material_Management_System.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Construction_Material_Management_System.Model.Construction;

public interface ConstructionRepository extends JpaRepository<Construction,Long>{
    
}
