package com.example.Construction_Material_Management_System.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.Construction_Material_Management_System.Model.Construction;
import com.example.Construction_Material_Management_System.Repository.ConstructionRepository;

@Component 
public class ConstructionDAO {
    public final ConstructionRepository repository;
    public ConstructionDAO(ConstructionRepository repository){
        this.repository=repository;
    }

    public Construction saveMat(Construction construction){
        return repository.save(construction);
    }

    public List<Construction> getMat(){
        return repository.findAll();
    }

    public Construction getMatById(Long id){
        return repository.findById(id).get();
    }

    public void deleteMat(Long id){
        repository.deleteById(id);
    }

    public Construction updateMat(Long id,Construction construction){
        Construction oldData=repository.findById(id).orElseThrow();

        oldData.setMaterialName(construction.getMaterialName());
        oldData.setMaterialCategory(construction.getMaterialCategory());
        oldData.setBrand(construction.getBrand());
        oldData.setUnitOfMeasurement(construction.getUnitOfMeasurement());
        oldData.setPricePerUnit(construction.getPricePerUnit());
        oldData.setAvailableStock(construction.getAvailableStock());
        oldData.setManufacturingDate(construction.getManufacturingDate());

        return repository.save(oldData);
    }
}
