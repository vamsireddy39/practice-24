
import './App.css';
import Header from './common/Header';
import Home from './Home';
import Footer from './common/Footer';
import Contact from './contact';
import Carrers from './Carrers';
import Bpm from './Services/bpm';
import Crm from './Services/crm';
import Csd from './Services/csd';
import Erp from './Services/Erp';
import Psm from './Services/psm';
import Sa from './Services/sa';
import Epm from  './solutions/Epm';

import Hcm from  './solutions/Hcm';

import Banks from './fields/Banks';
import Healthcare from './fields/Healthcare';
import Hotels from './fields/Hotels';
import Industries from './fields/Industries';
import Logistics from './fields/Logistics';
import Supermarkets from './fields/Supermarkets';


import {BrowserRouter,Routes,Route} from "react-router-dom"
import Aboutus from './Aboutus';

function App() {
  return (
    <div>
      <BrowserRouter>
     

        {/* Define Routes here */}
        <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="/carrers" element={<Carrers />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/bpm" element={<Bpm />} />
          <Route path="/crm" element={<Crm />} />
          <Route path="/csd" element={< Csd />} />
          <Route path="/erp" element={<Erp/>} />
          <Route path="/psm" element={<Psm />} />
          <Route path="/epm" element={<Epm />} />
          <Route path="/hcm" element={<Hcm/>} />
          <Route path="/sa" element={<Sa/>} />
          <Route path="/Banks" element={<Banks/>} />
          <Route path="/healthcare" element={<Healthcare/>} />
          <Route path="/hotels" element={<Hotels/>} />
          <Route path="/industries" element={<Industries/>} />
          <Route path="/logistics" element={<Logistics/>} />
          <Route path="/supermarkets" element={<Supermarkets/>} />
         
        </Routes>
    
    </BrowserRouter>
</div>
    
       
  );
}

export default App;
