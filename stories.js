const cases={
solar:["In Progress",
"I designed solar panels from scratch for a 3U CubeSat at the Hawaiʻi Space Flight Laboratory. I led fabrication and testing, from screening individual cells to revising the flight PCBs.",
["15 V maximum power point tracker (MPPT) rating on the selected power system","Z faces — four cells in series (4S1P)","Y faces — five cells in series (5S1P)","200+ cells screened, 34 qualified for flight"],
"KiCad|Photovoltaics|PCB Layout|Soldering|Electrical Characterization|Test Planning|Failure Analysis",
"Each spacecraft face had a different usable area. I had to fit the cells and their interconnects within that space and account for how the series voltage would interact with the spacecraft power system.",
"I needed a layout we could assemble reliably and a way to distinguish a weak cell from an assembly fault before committing to flight hardware.",
"Designing the Panels and Screening Cells",
"I laid out the cell footprints, interconnects and bypass protection in KiCad. I measured open-circuit voltage and short-circuit current, then used luminescence images to look for inactive areas that terminal measurements could miss. I wrote procedures for cell screening, board checks and partial-shading tests.",
"Finding Two Causes of Lost Power",
"I tested two four-cell panels individually under a high-intensity lamp. With no cells shaded, the panels produced 4.820 V and 2.696 V against expected values of 9.453 V and 8.790 V. These were open-circuit readings. Measuring maximum power requires a load sweep. I shaded one cell at a time, checked polarity and probed each bypass path.</p><p>The diodes worked after I removed them. New diodes showed the same shorts on the boards. At D4 and D6 on both panels, negative copper pads touched the positive backs of the cells. On the second panel, solder had also flowed from a negative tab under the cell at D5.",
"I moved the negative pads and added clearance for actual cell dimensions and solder spread. DC load testing is underway. I’m varying the load to locate peak power and still need to verify the revised layout on hardware.",
[1,"Individual solar cells in protective trays at HSFL."],
[2,"The lamp and multimeters used to characterize solar cells at the lab bench."]],
management:["Active",
"I manage Team RoSE’s University Rover Challenge entry, coordinating 35 members across eight subteams as we prepare for competition in Utah.",
["35 members across eight subteams","Approximately $30,000 team budget","University Rover Challenge · 2027"],
"Project Management|Systems Integration|Budget Tracking|Procurement|Design Reviews|Team Leadership",
"Eight subteams build one rover. A change to a motor, for example, can affect the mechanical mount, the power budget and the software that controls it.",
"I coordinate those decisions across the team and make sure members know who to talk to when their work overlaps.",
"Preparing the Design Review",
"I compiled the preliminary design review (PDR) document from the subsystem plans. I mapped out when the team would need drive hardware and a working communications link to begin integrated testing.",
"Keeping Members Connected",
"In one-on-ones, I ask members what they want to build and where they could use a hand. I want people to feel comfortable asking questions early. I also review parts requests, track spending and follow up with vendors on delivery dates.",
"The PDR gives us a shared plan for the build. I’m now coordinating joint testing and keeping members involved as we prepare for Utah.",
[40,"Team RoSE with the rover and its robotic arm."]],
avionics:["Active",
"I lead Team RoSE’s electrical integration. For each new device, I check its supply voltage, current demand, connection and protection before it goes on the rover.",
["4S8P battery pack","14.8 V nominal","3.7 V, 4,500 mAh cells"],
"Power Budgeting|System Diagrams|Circuit Protection|Wire Harnessing|KiCad|Technical Training",
"Each subteam chooses hardware that draws from the same battery. A device that works on its own can still overload a shared supply.",
"I needed a power map that teammates could follow from the battery to each load.",
"Mapping the Power System",
"I drew the distribution diagram and grouped devices by supply voltage. When a team proposes a new device, I update the current totals and trace its path through the converter, connector and harness.",
"Protection and Training",
"I added an emergency stop near the battery, inline fuses for computing equipment and revised PCB connectors to the design. I trained members in IPC-A soldering practices, schematic capture, PCB layout, wire harnessing and system diagrams.",
"The diagram gives us a common reference for reviewing new loads and tracing connections during integration.",
[47,"Rover hardware during hands-on integration."],
[18,"The University Rover Challenge team at a Team RoSE general meeting."]],
pcb:["In Progress",
"I adapted Texas Instruments reference designs for two rover power boards. I designed the PCB layouts and modified the connectors and enable controls to fit our electrical system.",
["14.8 V nominal battery","5 V buck | 12-36 V design input","12 V buck-boost | 12-27 V design input"],
"KiCad|PSpice for TI|Power Budgeting|DC-DC Conversion|PCB Layout|Component Selection",
"The rover’s battery voltage changes with charge and motor demand. Before selecting converters, I needed to know how much current each regulated supply would have to deliver.",
"I needed two designs that covered the pack’s operating range, fit the available space and could accommodate changes to the rover.",
"From Device List to Board Layout",
"I collected voltage and current requirements from each subsystem, grouped devices by rail and summed their current demands. Board area and component availability shaped the layout. The input ranges below are design targets pending hardware testing.",
"Simulation and Bench Testing",
"I simulated startup on the 5 V board in PSpice, tracking input, output and switch-node voltages alongside inductor and load current. The simulation reaches about 10 A of load current, below the 20 A design target. I plan to start with a current-limited supply, verify enable behavior, sweep input voltage and step the load while measuring regulation, ripple and thermal rise.",
"Both layouts are complete. Purchasing is awaiting funding. Current and power figures are design targets pending fabrication and bench testing.",
["board-5-front.webp","Front render of the Team RoSE 5 V buck converter PCB."]],
ground:["In Progress",
"I’m helping build a rotating ground station at UH Mānoa for satellite observations, student training and research.",
["70 cm Discovery Dish · 1.69 GHz L-band feed","Yaesu G-5500 azimuth and elevation rotator","Planned control stack · Raspberry Pi 4, Hamlib and SatNOGS"],
"Ground Systems|RF Systems|Hardware Integration|Satellite Tracking|SatNOGS",
"A fixed omnidirectional antenna can listen across much of the sky. A directional dish concentrates reception in a narrower beam, so it needs to follow the satellite throughout a pass.",
"My goal is to help develop a reliable tracking station that students can use for observations and research.",
"Planning Antenna Tracking",
"In the proposed setup, the G-5500 turns the dish horizontally and adjusts its elevation so the L-band feed can follow a weather satellite across the sky.",
"Connecting Scheduling to Motion",
"The planned setup uses SatNOGS on a Raspberry Pi to schedule observations. Hamlib and the GS-232B interface connect the software to the rotator controller.",
"The station is still in development. A future test will check pointing and reception together during a scheduled pass.",
["dish.svg","Directional dish and feed for satellite reception."]],
cubesat:["In Progress",
"I’m leading early power planning for a student CubeSat concept that explores autonomous orbital debris avoidance.",
["Low Earth orbit","3U to 12U under consideration","Concept phase | power requirements still open"],
"Spacecraft Avionics|Electrical Power Systems|Mission Planning|Power Budgeting",
"An autonomous spacecraft needs power to sense its surroundings, process observations and respond. The duration and overlap of those activities will determine how much energy it needs in orbit.",
"My responsibility is to define how the spacecraft will generate, store and distribute power once the team settles on the mission profile.",
"Defining Operating Modes",
"I plan to start with the loads active during routine operations and compare them with the loads needed during a potential avoidance event. The first question is which devices must run simultaneously.",
"Sizing Generation and Storage",
"I’ll use the time spent in each mode to estimate energy use over an orbit. That will let me compare generation during sunlight with battery demand in eclipse.",
"The concept is still taking shape. The team has not finalized the spacecraft size, power budget or hardware selections.",
[43,"The HAAEA team with our ground station and satellite project poster."]],
rascal:["Finished",
"For NASA RASC-AL, I helped design Project PETAL, a lunar surface power system. I proposed storage, rover support and high-voltage distribution concepts and created most of the system diagrams in our final paper.",
["Eight proposed 15 kW modules · 120 kW gross","10 kV DC transmission over approximately 10 km","336-hour lunar night design case"],
"Power Systems|HVDC Distribution|Energy Storage|Systems Integration|Technical Diagrams|Technical Writing",
"A lunar base needs continuous power through a two-week night. Our proposal also placed the generation site roughly 10 km from the habitat, where equipment needed several different supply voltages.",
"I needed to show how generation, storage, transmission and mobile equipment could work together, including how the system would respond to a sudden load change.",
"Moving Power Across the Surface",
"I proposed a high-voltage DC link to reduce current over the long cable run. Our design brings 10 kV to a hub with a 3 kV distribution bus. I mapped how the hub would serve the habitat, industrial equipment, rover chargers and instruments.",
"Matching Storage to the Timescale",
"Our concept pairs a thermal storage vault made from lunar regolith for extended operation with a flywheel for short changes in demand. I illustrated how these systems connect to the electrical network and how rovers support deployment and charging.",
"Project PETAL was one of 14 national finalists. I contributed the integration diagrams and supporting material to our final technical paper. The power estimates describe the proposed system.",
[42,"Project PETAL team with our lunar power transfer poster."],
[41,"Team RoSE at the poster exhibition."]],
ostem:["Finished",
"During a ten-week NASA Ames internship, I built the command and data handling (C&DH) processor selector for the Small Spacecraft Systems Virtual Institute’s Auto Design web application.",
["200+ processor candidates","Mission-specific filtering and power comparison","Integrated into the main application"],
"Python|JavaScript|React|SQL|JSON|Full-Stack Development|Spacecraft Avionics|Trade Studies",
"The application had no C&DH selection module. A low-power processor could still exceed the available board space or fall short of the orbit-specific radiation requirement.",
"I was responsible for building the module from scratch, from the processor data and selection logic to the controls a spacecraft designer would use.",
"Filtering by Mission Requirements",
"I translated component tables into a catalog of processor candidates. I built the filtering rules and a custom board option so users could evaluate hardware outside the catalog.",
"Integrating the Web Application",
"I connected the selection logic to the React interface so users could change mission inputs and compare the resulting choices. I checked recommendations against the catalog, worked with the team on integration and contributed to propulsion component selection.",
"The team integrated my module into the main application. I presented the workflow to NASA engineers and documented the work in a technical report.",
[24,"Our team presenting the S3VI Auto Design Web Application at NASA Ames."],
[26,"With fellow interns at NASA Ames."],
[25,"A lighter moment at Ames during the summer internship."]]
}
const order=[0,1,7,2,3,4,5,6]
const dataTables={
pcb:[['Output','Input target','Load target'],['5 V','12-36 V','20 A / 100 W'],['12 V','12-27 V','30 A / 360 W']],
rascal:[['Load','Proposed Supply'],['Habitat','120/240 V AC'],['Resource processing','480 V AC'],['Rover charging','48 V DC'],['Instruments','24 V DC']],
cubesat:[['Design Question','Quantity','Calculation'],['Peak load','W','Sum of simultaneous loads'],['Energy per mode','Wh','Power × hours in mode'],['Orbit energy','Wh','Sum across all modes']],
solar:[['Panel','Voltage deficit','Shorted paths'],['EM 1','49.0%','D4, D6'],['EM 2','69.3%','D4, D5, D6']],
ostem:[['Selection Stage','Question'],['Compatibility','Does the board fit?'],['Capability','Does it meet the radiation threshold?'],['Power','Which viable candidate uses the least power?']]
}
function badge(status){return '<span class="badge" data-state="'+status+'">'+status+'</span>'}
function hardware(){
 return '<h3>Ground Station Hardware</h3><div class="hardware">'+[
 [6489,'Dish, feed, coaxial cable and mounting hardware before assembly.'],
 [6491,'Yaesu G-5500 antenna rotator components and control hardware.'],
 [6490,'Rotator cabling, USB adapter and RTL-SDR receiver on the bench.']
 ].map(picture).join('')+'</div>'
}
function photoFile(id){return typeof id==='number'?id+'.jpg':id}
function picture(pic){
 if(!pic)return ''
 return `<figure class="evidence"><button aria-label="Enlarge photo" data-photo="${pic[0]}"><img loading="lazy" decoding="async" src="${photoFile(pic[0])}" alt="${pic[1]}"><span>⤢</span></button><figcaption>${pic[1]}</figcaption></figure>`
}
function technicalTable(id){
 const rows=dataTables[id]
 if(!rows)return ''
 return '<table>'+rows.map((row,i)=>'<tr>'+row.map(v=>i?'<td>'+v+'</td>':'<th scope="col">'+v+'</th>').join('')+'</tr>').join('')+'</table>'
}
function story(i){
 const [id,org,,title]=projects[i],next=projects[order[(order.indexOf(i)+1)%order.length]]
 const [status,intro,facts,tools,situation,task,first,a,second,b,result,cover,extra,third]=cases[id]
 return `<article class="page study"><button type="button" class="closeProject" data-close-project-button aria-label="Close ${title} details">×</button><a href="#work" data-close-project class="micro">← Work</a><div class="eyebrow micro">P·0${order.indexOf(i)+1} &nbsp; / &nbsp; ${org}</div>
 <h2 class="studyTitle">${title}</h2><p class="deck">${intro}</p>
 <div class="overview"><div><h2>At a Glance</h2><ul>${facts.map(f=>'<li>'+f+'</li>').join('')}</ul></div>
 <div><div class="statusLine"><small>Status</small> ${badge(status)}</div><small>Tools &amp; Skills</small><div class="stack">${tools.split('|').map(s=>'<span>'+s+'</span>').join('')}</div></div></div>
 ${projectReport(id)}${id==="pcb"?"":picture(cover)}
 <div class="narrative"><h2>The Problem</h2><p>${situation}</p><h3>My Objective</h3><p>${task}</p>
 <h2>Approach</h2><h3>${first}</h3><p>${a}</p>${id==="solar"?engineeringModel():technicalTable(id)}${engineeringAnalysis(id)}${id==="pcb"?boardGallery():""}${id==="ground"?hardware():""}<h3>${second}</h3><p>${b}</p>${id==="solar"?technicalTable(id)+flightPanels():""}${third?'<div class="photoPair">'+picture(extra)+picture(third)+'</div>':picture(extra)}
 <h2>${status==="Finished"?"Results":"Progress and Next Steps"}</h2><p>${result}</p>${id==="avionics"?'<a href="#pcb">View converter design &#8594;</a>':""}</div>
 <div class="endlinks"><a href="#work" data-close-project>← All Projects</a><a href="#${next[0]}">Next · ${next[3]} →</a></div></article>`
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-photo]')
 if(!trigger)return
 const viewer=document.getElementById('photoView')
 viewer.classList.toggle('sideways',['6489','6490','6491'].includes(trigger.dataset.photo))
 viewer.querySelector('img').src=trigger.querySelector('img').src
 viewer.querySelector('img').alt=trigger.querySelector('img').alt
 viewer.querySelector('p').textContent=trigger.querySelector('img').alt
 viewer.showModal()
})


function boardGallery(){
 return [5,12].map(v=>{
 const views=[['front','Front Render'],['back','Back Render'],['layout','Copper Layout'],['schematic','Schematic']]
 const tiles=views.map(([key,label])=>{
 const file='board-'+v+'-'+key+'.webp'
 const caption=v+' V '+label
 return '<figure class="evidence"><button data-photo="'+file+'" aria-label="Enlarge '+caption+'"><img loading="lazy" decoding="async" src="'+file+'" alt="'+caption+'"><span>↗</span></button><figcaption>'+caption+' <a href="'+file+'" target="_blank" rel="noopener">Full size ↗</a></figcaption></figure>'
 }).join('')
 return '<section class="boards"><h3>'+v+' V Converter</h3><div>'+tiles+'</div>'+(v===5?picture(['startup-5v.webp','5 V startup simulation in PSpice. The output rises to 5 V with a simulated load of about 10 A.']):'')+'</section>'
 }).join('')
}

function flightPanels(){
 const views=[['z-front','Z Face · Front','Four solar cell footprints on the front of the Z-face PCB'],['z-back','Z Face · Back','Diode footprints and the MPPT connector on the back of the Z-face PCB'],['y-front','Y Face · Front','Five solar cell footprints on the front of the Y-face PCB']]
 return '<section class="boards flightPanels"><h3>Flight Model PCB Renders</h3><div>'+views.map(([key,title,alt])=>{
 const file='fm-'+key+'.webp'
 return '<figure class="evidence"><button data-photo="'+file+'" aria-label="Enlarge '+title+'"><img loading="lazy" decoding="async" src="'+file+'" alt="'+alt+'"><span>↗</span></button><figcaption>'+title+' <a href="'+file+'" target="_blank" rel="noopener">Full size ↗</a></figcaption></figure>'
 }).join('')+'</div></section>'
}

function engineeringModel(){
 const photos=[
 [6117,'Solar cells and bare PCBs laid out for assembly.'],
 [6136,'Soldering the contacts on the backs of the cells.'],
 [6142,'A close look at the connections between two mounted cells.'],
 [6232,'Checking the assembled four-cell panel with multimeter probes.'],
 [6233,'The engineering model test bench with the lamp, panels and meters.']
 ]
 return '<section class="narrative emGallery"><h2>Engineering Model Assembly and Testing</h2><div>'+photos.map(picture).join('')+'</div></section>'
}

function projectReport(id){
 if(id==='rascal')return '<a class="reportLink" target="_blank" rel="noopener" href="PETAL-Technical-Paper.pdf">Read the PETAL Technical Paper (PDF) &#8599;</a>'
 if(id==='ostem')return '<a class="reportLink" download href="NASA-S3VI-Report.docx">Download My NASA Ames Final Report (DOCX) &#8595;</a>'
 return ''
}
const calculations={
solar:['String voltage and power','Datasheet estimate · AM0 at 28 °C',
'The 26.62 cm² Spectrolab XTJ cells fit four across each Z panel and five across each Y panel. Series connections add voltage while the weakest cell can limit string current. I ranked more than 200 screened cells by current to select closely matched strings.',
['Iₘₚ = 17.02 mA/cm² × 26.62 cm² = 453 mA','Z · 4S1P → 4 × 2.348 V × 0.45307 A ≈ 4.26 W','Y · 5S1P → 5 × 2.348 V × 0.45307 A ≈ 5.32 W'],
'The five-cell open-circuit voltage is 5 × 2.633 V = 13.17 V. At 15 °C, the −5.8 mV/°C per-cell coefficient raises that estimate to 13.54 V. That leaves 1.46 V below the 15 V MPPT rating at this temperature. The full cold-case check still needs the flight temperature range and EPS absolute input limit.',
'On the two-layer boards I used 0.3 mm traces, revised pad clearances and removed unnecessary diodes and connectors to fit the structure. I selected the 1N5819UR-1 bypass diode with forward drop, temperature range and spacecraft material requirements in mind.'],
management:['Scheduling integration around delivery dates','Planning example · rover hardware',
'The PDR identified motor delivery and the rover communications link as schedule dependencies. I track the owner, interface requirements and due date for each handoff. For the mobility team, getting motors in time means leaving room to install them and test the assembled drive.',
['Latest arrival = integration date − installation time − test time','Example · 14 days available − 5 days installation − 6 days testing = 3 days of slack'],
'In this example a four-day shipping delay pushes readiness back one day. That is when I’d bring mobility and avionics together to identify work they can test independently, such as connector fit and harness continuity.'],
avionics:['Current on the shared copper bus','Preliminary load scenarios · 14.8 V nominal',
'The 4S8P pack feeds the motors and electronics through a common copper bus. For each mode I count active loads, including any joint holding a payload during travel. I use motor-controller supply current at the battery and account for conversion losses on regulated rails.',
['Pack capacity = 8 × 4.5 Ah = 36 Ah','Nominal energy = 14.8 V × 36 Ah = 532.8 Wh','1,500 W scenario ÷ 14.8 V ≈ 101 A','2,500 W scenario ÷ 14.8 V ≈ 169 A'],
'At a fixed 2,500 W, a drop to 13 V raises the estimate to 192 A. At 169 A, every milliohm in the supply path costs about 0.17 V. These estimates show why I want to log battery voltage and bus current together during acceleration, arm motion and loaded driving.',
'I size wire by current, run length and allowable voltage drop. Inline fuses protect the compute branches. Final current limits depend on measured simultaneous loads.'],
pcb:['Sizing both converter rails','Design targets · 13–17 V rover battery',
'I used the LM25119 and LM5176-Q1 datasheet reference circuits as starting points and laid out both boards in KiCad. I retained the reference switching and filter values, added enable control and adapted the connectors to the rover.',
['5 V buck · 5 V × 20 A = 100 W','12 V buck-boost · 12 V × 30 A = 360 W','Both rails at target · 460 W ÷ (14.8 V × 0.90) ≈ 34.5 A'],
'The 90% efficiency is an assumption for estimating battery demand. At that efficiency the two boards together would dissipate about 51 W at full output. I plan to measure input and output power and check the MOSFETs and inductors for hot spots.',
'For the 5 V buck, ideal duty cycle falls from 38.5% at 13 V to 29.4% at 17 V. With fixed inductance L and switching frequency f, per-phase ripple follows ΔI ≈ (Vᵢₙ − 5 V) × D / (L × f). The high end of the input range gives the larger ripple in continuous conduction.',
'I used wide copper pours and via arrays for high-current paths. I kept input bypass capacitors close to the switches, shortened gate paths and routed feedback away from switching nodes to reduce noise coupling.'],
ground:['What the dish adds to the link','Illustrative downlink · 1.69 GHz',
'The proposed 70 cm Discovery Dish uses an L-band feed. The Yaesu G-5500 provides 450° of azimuth travel and 180° of elevation travel. Pointing matters because the dish concentrates its gain in a narrow direction.',
['Wavelength = c / f ≈ 0.177 m','Free-space loss = 20 log₁₀(4πR / λ)','500 km slant range → 151.0 dB','1,000 km slant range → 157.0 dB'],
'Doubling the range costs about 6 dB, leaving a quarter of the received power with everything else fixed. The quoted dish gain is 17.7 dBi. A complete link budget still needs transmitter power, polarization, pointing losses and receiver noise.'],
cubesat:['Energy through eclipse','Illustrative sizing case · mission orbit undecided',
'The proposal combines ground tracking with onboard observations. I’m separating routine processing from the extra power needed during a close approach. The example below assumes a 90-minute orbit, 35 minutes in eclipse and one five-minute processing burst in eclipse.',
['Baseline · 10 W × 1.5 h = 15 Wh per orbit','Extra processing · 6 W × 5/60 h = 0.50 Wh','Eclipse load · 10 W × 35/60 h + 0.50 Wh = 6.33 Wh','Battery · 6.33 Wh ÷ (0.30 × 0.90) ≈ 23.5 Wh'],
'This assumes 30% allowable depth of discharge and 90% discharge efficiency. With 55 minutes of sunlight and an assumed 80% overall delivery efficiency, replenishing 15.5 Wh requires about 21.1 W of average array output in sunlight before design margin. The actual payload, orbit and pointing profile will set the flight values.'],
rascal:['Why transmit at 10 kV?','Concept study · equal delivered power and cable resistance',
'Our eight proposed 15 kW modules provide 120 kW gross. I compared the transmission backbone with the hub’s 3 kV distribution voltage using the same idealized power level over the roughly 10 km route.',
['10 kV · 120,000 W ÷ 10,000 V = 12 A','3 kV · 120,000 W ÷ 3,000 V = 40 A','Cable loss ratio = (12 A / 40 A)² = 0.09'],
'For the same conductor resistance, the 10 kV case cuts resistive loss by 91%. That comparison isolates the cable. Verifying the proposal’s transmission efficiency target of over 90% would also require the actual loop resistance and conversion losses.'],
ostem:['Screening a processor before comparing power','Illustrative inputs · simplified selection logic',
'I implemented eligibility checks in Python so a low-power board could only enter the comparison after passing processor class, radiation and dimensional constraints. The React interface also accepts a custom board.',
['Example dose requirement · 8 krad × 1.5 margin = 12 krad','Board A · 2 W, 10 krad → below threshold','Board B · 3 W, 15 krad → eligible if it fits','Board C · 4 W, 20 krad → eligible if it fits'],
'If B and C both fit and match the selected class, B uses 1 W less. Over 24 hours of continuous operation that saves 24 Wh. These example boards demonstrate the decision process. Direct throughput and interface checks were proposed as future extensions.']
}
function engineeringAnalysis(id){
 const [title,label,lead,lines,...notes]=calculations[id]
 const sources={solar:'<a href="https://www.spectrolab.com/DataSheets/cells/PV%20XTJ%20Cell%205-20-10.pdf">Spectrolab XTJ datasheet ↗</a>',pcb:'<a href="https://www.ti.com/lit/ds/symlink/lm25119.pdf">LM25119 ↗</a> · <a href="https://www.ti.com/lit/ds/symlink/lm5176-q1.pdf">LM5176-Q1 ↗</a>'}
 return '<section class="engineering"><small>'+label+'</small><h3>'+title+'</h3><p>'+lead+'</p><div class="mathRows">'+lines.map(line=>'<div>'+line+'</div>').join('')+'</div>'+notes.map(n=>'<p>'+n+'</p>').join('')+(sources[id]||'')+'</section>'
}
