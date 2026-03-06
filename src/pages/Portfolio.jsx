import { useState } from "react";

import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

import NetworkModal from "../modals/NetworkModal";
import BankModal from "../modals/BankModal";

import ProjectStat from "../components/ProjectStat";
import Certifications from "../components/Certifications";
import Education from "../components/Education";
import SegmentationModal from "../modals/SegmentationModal";
import RAGModal from "../modals/RagModal";
import RecommenderModal from "../modals/RecomenderModal";

const MODAL_MAP = {
  network: NetworkModal,
  bank: BankModal,
  segment : SegmentationModal,
  recommend : RecommenderModal,
  rag: RAGModal
};

export default function Portfolio(){

  const [selectedProject,setSelectedProject] = useState(null);

  const renderModal = ()=>{

    if(!selectedProject) return null;

    const Modal = MODAL_MAP[selectedProject.layout];

    return (
      <Modal
        project={selectedProject}
        closeModal={()=>setSelectedProject(null)}
      />
    );
  };

  return(

    <>
      <Nav/>
      <Hero/>
      <ProjectStat/>
      <Skills/>
      <Projects onSelect={setSelectedProject}/>
      <Education/>
      <Experience/>
      <Certifications/>
      <Contact/>
      <Footer/>

      {renderModal()}
    </>

  );
}