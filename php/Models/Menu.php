<?php

Class Menu{


        public string $titre;
        public string $description;
        public string $img;
        public string $theme;
        public int $plat;
        public int $convives;
        public int $prix;
        public int $allergenes;
        public string $condition;
        public string $regime;


        public function setTitre(string $titre){
    		$this->titre = $titre;
    	
    }

     public function getTitre(){
    		return $this->titre;
    	
    }

     public function setDescription(string $description){
    		$this->description = $description;
    	
    }

     public function getDescription(){
    		return $this->description;
    	
    }



        public function __construct(string $titre, string $description)
        {
           
          $this->titre = $titre;
          $this->description = $description;
        }

       
}



 


