window.alderbrookDepartmentsMarkup=hero=>{
 const programs=window.ALDERBROOK_PROGRAM_CATALOG?.programs||[];
 const schools=[...new Set(programs.map(program=>program.school))];
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const cards=schools.map((school,index)=>{
  const related=programs.filter(program=>program.school===school);
  return `<article class="school-tile"><span>${String(index+1).padStart(2,'0')}</span><b>${escape(school)}</b><p>${related.length} programme${related.length===1?'':'s'} in the catalogue</p><div><a href="/academics?program=${encodeURIComponent(related[0].title)}">View programme ↗</a> · <a href="/faculty?school=${encodeURIComponent(school)}">Faculty ↗</a></div></article>`;
 }).join('');
 return `${hero('ACADEMICS','Schools and departments','Explore the academic areas, programmes and faculty of Alderbrook University.')}<section class="section wrap"><div class="section-heading"><div><span class="eyebrow">ACADEMIC COMMUNITY</span><h2>Schools of study</h2></div><p>Find a school and follow its programmes or meet the faculty supporting them.</p></div><div class="school-grid">${cards}</div></section><section class="section section-dark"><div class="wrap image-story"><img src="images/laboratory.jpg" alt="Illustrative science laboratory" loading="lazy"><div><span class="eyebrow">LEARNING SPACES</span><h2>Ideas in practice</h2><p>Explore the research, laboratories and collaborative spaces that support learning across disciplines.</p><a class="button button-gold" href="/research">Explore research <span>→</span></a></div></div></section>`;
};
