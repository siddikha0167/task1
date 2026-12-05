package com.example.Construction_Material_Management_System.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Construction_Material_Management_System.DAO.ConstructionDAO;
import com.example.Construction_Material_Management_System.Model.Construction;

@Service 
public class ConstructionService {
    public final ConstructionDAO dao;
    public ConstructionService(ConstructionDAO dao){
        this.dao=dao;
    }

    public Construction saveMat(Construction construction){
        return dao.saveMat(construction);
    }

    public List<Construction> getMat(){
        return dao.getMat();
    }

    public Construction getMatById(Long id){
        return dao.getMatById(id);
    }

    public void deleteId(Long id){
         dao.deleteMat(id);
    } 

     public Construction updateMat(Long id,Construction construction){
        return dao.updateMat(id,construction);
    }
}
