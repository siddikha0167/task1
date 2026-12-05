package com.example.Construction_Material_Management_System.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


import com.example.Construction_Material_Management_System.Model.Construction;
import com.example.Construction_Material_Management_System.Service.ConstructionService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;




@CrossOrigin (origins = "*")
@RestController 
@RequestMapping ("/api/construction-materials")
public class ConstructionController {
    public final ConstructionService service;
    public ConstructionController(ConstructionService service){
        this.service=service;
    }

    @PostMapping
    public Construction saveMat(@RequestBody Construction construction){
        return service.saveMat(construction);
    }

    @GetMapping
    public List<Construction> getMat(){
        return service.getMat();
    }   
    
    @GetMapping ("/{id}")
    public Construction getMatById(@PathVariable Long id){
        return service.getMatById(id);
    }

    @PutMapping("/{id}")
    public Construction updateMat(@PathVariable Long id,@RequestBody Construction construction){
        return service.updateMat(id, construction);
    }

    @DeleteMapping ("/{id}")
    public void deleteById(@PathVariable Long id){
        service.deleteId(id);
    }
}
