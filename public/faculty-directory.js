(()=>{
 const nextPortrait={women:31,men:31};
 const make=(school,records)=>records.map(([id,name,role,qualification,university,bio,gender])=>({id,school,name,role,qualification,university,bio,photo:`https://randomuser.me/api/portraits/${gender}/${nextPortrait[gender]++}.jpg`}));
 window.ALDERBROOK_FACULTY_DIRECTORY=[
 ...make('School of Business',[
  ['meera-srinivasan','Dr. Meera Srinivasan','Professor of Strategic Management','Ph.D. in Management','University of Oxford','Meera studies how organisations build resilient strategies and turn research into practical decisions.','women'],
  ['daniel-mercer','Dr. Daniel Mercer','Associate Professor of Finance','Ph.D. in Finance','Stanford University','Daniel teaches corporate finance and investment analysis, with an emphasis on responsible financial decision-making.','men'],
  ['aisha-rahman','Dr. Aisha Rahman','Professor of Marketing','Ph.D. in Marketing','National University of Singapore','Aisha explores consumer behaviour, digital markets, and the role of evidence in brand strategy.','women'],
  ['javier-morales','Dr. Javier Morales','Associate Professor of Entrepreneurship','D.B.A. in Entrepreneurship','IE Business School, Spain','Javier works with student founders on venture design, family enterprise, and inclusive innovation.','men']
 ]),
 ...make('School of Management & Technology',[
  ['kavya-nair','Dr. Kavya Nair','Professor of Business Analytics','Ph.D. in Business Analytics','University of Toronto','Kavya connects decision science, financial technology, and data-led management practice.','women'],
  ['ethan-cole','Dr. Ethan Cole','Associate Professor of Digital Transformation','Ph.D. in Information Systems','The University of Melbourne','Ethan researches how organisations adopt technology and redesign services around people.','men'],
  ['leila-haddad','Dr. Leila Haddad','Professor of Accounting and FinTech','Ph.D. in Accounting','London School of Economics','Leila focuses on transparent reporting, digital payments, and the changing responsibilities of finance teams.','women'],
  ['noah-bennett','Dr. Noah Bennett','Associate Professor of Operations','Ph.D. in Operations Research','University of Warwick','Noah teaches operations, supply chains, and analytical approaches to complex business systems.','men']
 ]),
 ...make('School of Advanced Computing',[
  ['arjun-menon','Dr. Arjun Menon','Professor of Artificial Intelligence','Ph.D. in Computer Science','University of California, Berkeley','Arjun works on reliable machine learning and helps students connect computing theory with useful products.','men'],
  ['linh-nguyen','Dr. Linh Nguyen','Associate Professor of Data Science','Ph.D. in Data Science','National University of Singapore','Linh specialises in data-intensive systems, responsible AI, and visual communication of evidence.','women'],
  ['mateo-silva','Dr. Mateo Silva','Professor of Cybersecurity','Ph.D. in Computer Security','ETH Zürich','Mateo studies secure systems and digital resilience, combining research with hands-on laboratory teaching.','men'],
  ['sofia-petrov','Dr. Sofia Petrov','Associate Professor of Software Engineering','Ph.D. in Software Engineering','University of Helsinki','Sofia explores dependable software, cloud platforms, and collaborative approaches to product development.','women']
 ]),
 ...make('School of Applied Engineering',[
  ['rahul-iyer','Dr. Rahul Iyer','Professor of Mechanical Engineering','Ph.D. in Mechanical Engineering','Imperial College London','Rahul teaches design and manufacturing, with research interests in energy-aware engineering systems.','men'],
  ['amara-okafor','Dr. Amara Okafor','Professor of Civil Engineering','Ph.D. in Civil Engineering','University of Cape Town','Amara works on resilient infrastructure and brings field-based problem solving into the classroom.','women'],
  ['kenji-watanabe','Dr. Kenji Watanabe','Associate Professor of Electronics','Ph.D. in Electrical Engineering','The University of Tokyo','Kenji teaches electronics and embedded systems, with a focus on careful experimentation and prototyping.','men'],
  ['elena-kovacs','Dr. Elena Kovacs','Professor of Biotechnology','Ph.D. in Biotechnology','ETH Zürich','Elena studies applied biotechnology and mentors students in laboratory practice and research communication.','women']
 ]),
 ...make('School of Law',[
  ['nandita-rao','Dr. Nandita Rao','Professor of Constitutional Law','Ph.D. in Law','University of Cambridge','Nandita writes and teaches on constitutional institutions, legal reasoning, and public accountability.','women'],
  ['marcus-reed','Dr. Marcus Reed','Associate Professor of Commercial Law','S.J.D. in Law','Columbia University','Marcus focuses on commercial regulation and clear, research-based approaches to legal problem solving.','men'],
  ['salma-elamin','Dr. Salma El-Amin','Professor of Human Rights and Policy','Ph.D. in Human Rights Law','University of Oxford','Salma examines rights, institutions, and policy, and supports student work in legal advocacy.','women'],
  ['oliver-chen','Dr. Oliver Chen','Associate Professor of Legal Studies','Ph.D. in Law','The University of Hong Kong','Oliver teaches legal research and comparative law, connecting case analysis with changing social contexts.','men']
 ]),
 ...make('School of Liberal Arts & Humanities',[
  ['tara-williams','Dr. Tara Williams','Professor of English and Creative Writing','Ph.D. in English','University College London','Tara studies contemporary writing and helps students develop close reading and confident academic voices.','women'],
  ['samuel-okoye','Dr. Samuel Okoye','Professor of Economics','Ph.D. in Economics','The University of Chicago','Samuel teaches economic ideas through current policy questions, data, and historical perspectives.','men'],
  ['hyejin-park','Dr. Hyejin Park','Associate Professor of Psychology','Ph.D. in Psychology','Seoul National University','Hyejin researches learning and wellbeing, with a focus on ethical methods and evidence-led practice.','women'],
  ['luis-ortega','Dr. Luis Ortega','Professor of Media and Sociology','Ph.D. in Sociology','Complutense University of Madrid','Luis explores media, culture, and social change through interdisciplinary teaching and field research.','men']
 ]),
 ...make('School of Sciences',[
  ['ananya-bose','Dr. Ananya Bose','Professor of Physics','Ph.D. in Physics','University of Zurich','Ananya teaches modern physics and supports student research through careful laboratory work and scientific writing.','women'],
  ['david-kim','Dr. David Kim','Associate Professor of Chemistry','Ph.D. in Chemistry','Princeton University','David studies materials and reaction science, combining foundational chemistry with experimental learning.','men'],
  ['fatima-almansouri','Dr. Fatima Al-Mansouri','Professor of Applied Mathematics','Ph.D. in Mathematics','University of Cambridge','Fatima works on mathematical modelling and makes advanced quantitative ideas approachable to learners.','women'],
  ['peter-novak','Dr. Peter Novak','Associate Professor of Data Science','Ph.D. in Statistics','University of Amsterdam','Peter researches statistical learning and teaches students how to reason carefully from data.','men']
 ]),
 ...make('School of Design',[
  ['isha-kapoor','Dr. Isha Kapoor','Professor of Product Design','Ph.D. in Design','Royal College of Art, United Kingdom','Isha guides studio work in product development, user research, and thoughtful material choices.','women'],
  ['theo-martin','Dr. Theo Martin','Associate Professor of Interaction Design','Ph.D. in Human-Computer Interaction','Carnegie Mellon University','Theo researches accessible interfaces and helps teams turn early concepts into testable experiences.','men'],
  ['yuki-tanaka','Dr. Yuki Tanaka','Professor of Transportation Design','Ph.D. in Industrial Design','Delft University of Technology','Yuki combines mobility research, visualisation, and studio critique in transportation design education.','women'],
  ['andre-ferreira','Dr. André Ferreira','Associate Professor of Communication Design','Ph.D. in Visual Communication','University of São Paulo','André teaches visual identity and communication systems, with a strong interest in culture and public space.','men']
 ]),
 ...make('School of Aviation Studies',[
  ['priya-rao','Capt. Priya Rao','Professor of Aviation Safety','M.Sc. in Aviation Safety','Cranfield University','Priya brings aviation safety and human factors into scenario-based teaching and applied research.','women'],
  ['james-peterson','Dr. James Peterson','Associate Professor of Aerospace Systems','Ph.D. in Aerospace Engineering','Georgia Institute of Technology','James studies flight systems and supports project work in aerodynamics and aerospace design.','men'],
  ['salma-noor','Dr. Salma Noor','Professor of Air Transport Management','Ph.D. in Transport Studies','Embry-Riddle Aeronautical University','Salma researches air transport planning and the operational systems behind global aviation.','women'],
  ['daniel-wood','Capt. Daniel Wood','Associate Professor of Flight Operations','M.Sc. in Aviation Operations','UNSW Sydney','Daniel teaches flight operations and safety management through practical case-based learning.','men']
 ]),
 ...make('Alderbrook School of Medicine',[
  ['kavita-shah','Dr. Kavita Shah','Professor of Biomedical Sciences','Ph.D. in Biomedical Sciences','University of Melbourne','Kavita’s research focuses on biomedical research and foundational science.','women'],
  ['michael-ortiz','Dr. Michael Ortiz','Professor of Anatomy','Ph.D. in Anatomy','University of Toronto','Michael’s research focuses on human biology and science education.','men'],
  ['zara-hussain','Dr. Zara Hussain','Professor of Public Health','Ph.D. in Public Health','Johns Hopkins University','Zara’s research explores population health and research methods.','women'],
  ['benjamin-clarke','Dr. Benjamin Clarke','Professor of Physiology','Ph.D. in Physiology','University of Edinburgh','Benjamin’s research covers physiology and laboratory teaching.','men']
 ]),
 ...make('Quantum AI School for Advanced Research',[
  ['nia-clarke','Prof. Nia Clarke','Professor of Quantum Computing','Ph.D. in Quantum Information','Massachusetts Institute of Technology','Nia studies quantum information and helps students approach emerging computing fields with rigorous foundations.','women'],
  ['haruto-sato','Dr. Haruto Sato','Professor of Robotics and AI','Ph.D. in Robotics','The University of Tokyo','Haruto works across intelligent systems and robotics, combining theory with responsible, human-centred applications.','men'],
  ['amal-diallo','Dr. Amal Diallo','Associate Professor of Cognitive Computing','Ph.D. in Cognitive Science','University of Edinburgh','Amal explores the relationship between cognition and computation through interdisciplinary research.','women'],
  ['isaac-menon','Dr. Isaac Menon','Professor of Ethical AI','Ph.D. in Information Ethics','University of Amsterdam','Isaac teaches responsible innovation and studies how governance can keep pace with advanced AI.','men']
 ]),
 ...make('Doctoral Studies',[
  ['elena-garcia','Dr. Elena Garcia','Professor of Research Methods','Ph.D. in Higher Education','University of Edinburgh','Elena mentors doctoral researchers in research design, scholarly writing, and responsible supervision.','women'],
  ['omar-khalid','Dr. Omar Khalid','Associate Professor of Public Policy Research','Ph.D. in Public Policy','University of Cambridge','Omar supports doctoral work in policy, institutions, and the careful interpretation of evidence.','men'],
  ['grace-chen','Dr. Grace Chen','Professor of Arts and Humanities Research','Ph.D. in Comparative Literature','University of Toronto','Grace guides interdisciplinary scholarship and helps researchers shape clear, original arguments.','women'],
  ['daniel-nwosu','Dr. Daniel Nwosu','Associate Professor of Doctoral Studies','Ph.D. in Education','University of Oxford','Daniel works with doctoral candidates on research planning, academic practice, and long-term scholarly development.','men']
 ])
 ];
})();

// Fictional demonstration faculty. Portraits are generic remote sample images;
// all names, biographies, degrees, and teaching assignments are illustrative.
(()=>{
 const catalogue=()=>window.ALDERBROOK_PROGRAM_CATALOG?.programs||[];
 const schools=()=>[...new Set(catalogue().map(program=>program.school))];
 const profiles=()=>{
  const source=window.ALDERBROOK_FACULTY_DIRECTORY||[];
  const programs=catalogue();
  return source.map(person=>{
   const sameSchool=programs.filter(program=>program.school===person.school);
   const group=source.filter(item=>item.school===person.school);
   const position=group.findIndex(item=>item.id===person.id);
   const assigned=sameSchool.length<4?sameSchool:sameSchool.filter((_,index)=>index%group.length===position);
   return {...person,programmes:assigned.length?assigned:sameSchool.slice(0,1)};
  });
 };
 const photoFallback='images/faculty-placeholder.svg';
 const photo=(src,alt,klass='')=>`<img class="${klass}" src="${src}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.src='${photoFallback}'">`;
 const safe=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 const schoolImages=[
  'photo-1523240795612-9a054b0db644','photo-1517486808906-6ca8b3f04846','photo-1523580494863-6f303fbe76f1',
  'photo-1519457431-44ccd64a579b','photo-1523050854058-8df90110c9f1','photo-1509062522246-3755977927d7',
  'photo-1529070538774-1843cb3265df','photo-1498243691581-b145c3f54a5a','photo-1503676260728-1c00da094a0b',
  'photo-1524178232363-1fb2b075b655','photo-1532094349884-543bc11b234d','photo-1516321318423-f06f85e504b3'
 ];
 const schoolPhoto=school=>{
  const index=Math.max(0,schools().indexOf(school));
  return `https://images.unsplash.com/${schoolImages[index%schoolImages.length]}?auto=format&fit=crop&w=1800&q=88`;
 };
 const card=person=>{
  const programs=person.programmes||[];
  const courseNames=programs.map(program=>program.title);
  const extra=courseNames.length>2?` <span>+${courseNames.length-2} more</span>`:'';
  const courseLine=courseNames.slice(0,2).map(safe).join(' · ')||'Academic mentoring';
  return `<a class="faculty-card" href="/faculty?person=${encodeURIComponent(person.id)}" aria-label="Read about ${safe(person.name)}">
   <div class="faculty-card-photo">${photo(person.photo,`Portrait of ${safe(person.name)}`)}<span class="faculty-card-school">${safe(person.school)}</span></div>
   <div class="faculty-card-copy"><span class="faculty-card-role">${safe(person.role)}</span><h3>${safe(person.name)}</h3><p class="faculty-courses">${courseLine}${extra}</p><div class="faculty-credential"><small>${safe(person.qualification)}</small><b>${safe(person.university)}</b></div><span class="faculty-card-link">View profile <b>↗</b></span></div>
  </a>`;
 };
 const showcase=()=>`<div class="faculty-showcase" data-faculty-showcase><div class="faculty-school-list"><span class="eyebrow">OUR ACADEMIC COMMUNITY</span>${schools().map((school,index)=>`<button type="button" class="faculty-school-button${index===0?' active':''}" data-faculty-school="${safe(school)}"><span>${safe(school)}</span><b>›</b></button>`).join('')}</div><div class="faculty-showcase-image" data-faculty-showcase-image style="--faculty-showcase-image:url('${schoolPhoto(schools()[0]||'')}')"><div class="faculty-showcase-copy"><span class="eyebrow">FACULTY · ${schools().length} SCHOOLS</span><h3 data-faculty-showcase-title>${safe(schools()[0]||'Academic community')}</h3><p data-faculty-showcase-description>Meet the educators and mentors connecting rigorous study with new ideas, practical work, and a global outlook.</p><a class="button button-gold" data-faculty-showcase-link href="/faculty?school=${encodeURIComponent(schools()[0]||'')}">Meet this school <span>→</span></a></div></div></div>`;
 const cardGrid=(people,klass='faculty-grid')=>`<div class="${klass}">${people.map(card).join('')}</div>`;
 window.populateAcademicSchoolTiles=()=>{
  document.querySelectorAll('[data-academic-schools]').forEach(box=>{box.innerHTML=schools().map((school,index)=>`<a class="school-tile" href="/faculty?school=${encodeURIComponent(school)}"><span>${String(index+1).padStart(2,'0')}</span><b>${safe(school)}</b><i>Explore faculty ↗</i></a>`).join('')});
 };
 window.academicFacultySectionMarkup=()=>{
  const representative=[];
  for(const school of schools()){const person=profiles().find(item=>item.school===school);if(person)representative.push(person)}
  return `<section class="section faculty-academic-section"><div class="wrap"><div class="section-heading"><div><span class="eyebrow">FACULTY · MENTORS · MAKERS</span><h2>People who bring ideas to life</h2></div><p>Explore the academic schools, meet faculty members, and find the people behind the programmes you are considering.</p></div>${showcase()}<div class="faculty-academic-heading"><div><span class="eyebrow">A FEW PEOPLE TO MEET</span><h3>Across our schools</h3></div><a class="arrow-link" href="/faculty">Meet all 45 faculty profiles <span>→</span></a></div><div data-faculty-preview>${cardGrid(representative,'faculty-grid faculty-preview-grid')}</div><div class="faculty-section-foot"><a class="button button-outline" href="/faculty">Explore the faculty directory <span>↗</span></a></div></div></section>`;
 };
  window.facultyHomeTeaserMarkup=()=>`<section class="faculty-home-teaser"><div class="wrap faculty-home-teaser-inner"><div><span class="eyebrow">MEET THE PEOPLE WHO TEACH HERE</span><h2>Curious minds.<br><em>Generous mentors.</em></h2><p>Discover sample faculty profiles across all 12 academic schools and the programmes they support.</p></div><div class="faculty-home-portraits">${profiles().slice(0,4).map(person=>`<a href="/faculty?person=${encodeURIComponent(person.id)}" aria-label="Meet ${safe(person.name)}">${photo(person.photo,`Portrait of ${safe(person.name)}`)}</a>`).join('')}</div><a class="button button-gold" href="/faculty">Meet our faculty <span>→</span></a></div></section>`;
 window.facultyDirectoryPageMarkup=()=>{
  const params=new URLSearchParams(location.search);
  const person=params.get('person');
  const selectedSchool=params.get('school')||'';
  if(person){
   const selected=profiles().find(item=>item.id===person);
   if(selected){
    const courses=(selected.programmes||[]).map(program=>`<a class="faculty-program-link" href="/academics?program=${encodeURIComponent(program.title)}"><span>${safe(program.level)} · ${safe(program.duration)}</span><b>${safe(program.title)}</b><i>View programme details ↗</i></a>`).join('');
    return `<section class="faculty-profile-hero"><div class="wrap"><a class="faculty-back-link" href="/faculty${selectedSchool?`?school=${encodeURIComponent(selectedSchool)}`:''}">← Back to faculty directory</a><div class="faculty-profile-layout"><div class="faculty-profile-photo">${photo(selected.photo,`Portrait of ${safe(selected.name)}`)}</div><div class="faculty-profile-copy"><span class="eyebrow">${safe(selected.school)}</span><h1>${safe(selected.name)}</h1><p class="faculty-profile-role">${safe(selected.role)}</p><p class="faculty-profile-bio">${safe(selected.bio)}</p><div class="faculty-profile-credential"><div><small>QUALIFICATION</small><b>${safe(selected.qualification)}</b></div><div><small>DEGREE INSTITUTION</small><b>${safe(selected.university)}</b></div></div></div></div></div></section><section class="section wrap faculty-profile-programmes"><div class="section-heading"><div><span class="eyebrow">TEACHING & ACADEMIC GUIDANCE</span><h2>Programmes supported</h2></div><p>Explore the programmes supported through teaching and academic guidance.</p></div><div class="faculty-profile-program-grid">${courses||'<p>Programme details are being prepared.</p>'}</div></section>`;
   }
  }
  return `<section class="faculty-page-hero"><div class="wrap"><span class="eyebrow">ALDERBROOK FACULTY DIRECTORY</span><h1>Learn from people<br><em>who keep asking why.</em></h1><p>Explore faculty profiles, teaching areas, and academic backgrounds across every school of study.</p><div class="faculty-page-count"><b>45</b><span>faculty profiles</span><i>·</i><b>${schools().length}</b><span>academic schools</span></div></div></section><section class="section wrap faculty-directory-section">${showcase()}<div class="faculty-directory-tools"><div><span class="eyebrow">FIND YOUR FACULTY</span><h2>Meet our educators</h2></div><div class="faculty-filters"><label>Search faculty<input type="search" id="facultySearch" placeholder="Search name, subject, school…"></label><label>Academic school<select id="facultySchoolFilter"><option value="">All schools</option>${schools().map(school=>`<option value="${safe(school)}" ${school===selectedSchool?'selected':''}>${safe(school)}</option>`).join('')}</select></label></div></div><p class="faculty-result-count" id="facultyResultCount" aria-live="polite">Showing all 45 faculty profiles</p><div class="faculty-grid" id="facultyDirectoryGrid"></div><div class="faculty-no-results" id="facultyNoResults" hidden><h3>No profiles match that search.</h3><p>Try a name, programme, or another school.</p></div></section>`;
 };
  window.populateFaculty=()=>{
   const people=profiles(),preview=document.querySelector('[data-faculty-preview]');
   const grid=document.getElementById('facultyDirectoryGrid');
   const search=document.getElementById('facultySearch'),select=document.getElementById('facultySchoolFilter'),count=document.getElementById('facultyResultCount'),empty=document.getElementById('facultyNoResults');
   const renderPreview=(school='')=>{if(!preview)return;const filtered=school?people.filter(person=>person.school===school):schools().map(name=>people.find(person=>person.school===name)).filter(Boolean);preview.innerHTML=cardGrid(filtered,'faculty-grid faculty-preview-grid')};
   let renderDirectory=()=>{};
   if(grid){
    const querySchool=new URLSearchParams(location.search).get('school')||'';
    if(select&&querySchool)select.value=querySchool;
    renderDirectory=()=>{const query=(search?.value||'').trim().toLocaleLowerCase();const school=select?.value||'';const visible=people.filter(person=>(!school||person.school===school)&&(!query||[person.name,person.role,person.school,person.qualification,person.university,...(person.programmes||[]).map(program=>program.title)].join(' ').toLocaleLowerCase().includes(query)));grid.innerHTML=visible.map(card).join('');count.textContent=`Showing ${visible.length} of ${people.length} faculty profiles`;empty.hidden=visible.length>0;};
    search?.addEventListener('input',renderDirectory);select?.addEventListener('change',renderDirectory);renderDirectory();
   }
   renderPreview();
   const buttons=[...document.querySelectorAll('[data-faculty-school]')];
   buttons.forEach(button=>button.addEventListener('click',()=>{
    buttons.forEach(item=>item.classList.toggle('active',item===button));
    const school=button.dataset.facultySchool;
    renderPreview(school);
    if(select){select.value=school;renderDirectory()}
    const panel=button.closest('[data-faculty-showcase]');
    if(panel){const title=panel.querySelector('[data-faculty-showcase-title]'),desc=panel.querySelector('[data-faculty-showcase-description]'),link=panel.querySelector('[data-faculty-showcase-link]'),image=panel.querySelector('[data-faculty-showcase-image]');const matched=people.filter(person=>person.school===school);title.textContent=school;desc.textContent=`Meet ${matched.length} faculty profiles supporting ${catalogue().filter(program=>program.school===school).length} programme titles in this academic school.`;link.href=`/faculty?school=${encodeURIComponent(school)}`;image.style.setProperty('--faculty-showcase-image',`url('${schoolPhoto(school)}')`);}
   }));
   if(select?.value)buttons.find(button=>button.dataset.facultySchool===select.value)?.click();
  };
})();
