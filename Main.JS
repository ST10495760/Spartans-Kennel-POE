// Lightbox
document.addEventListener('DOMContentLoaded', function () {
  const lightImages = document.querySelectorAll('.lightbox');
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  const lbClose = document.getElementById('lb-close') || (() => {});
  lightImages.forEach(img=>{
    img.addEventListener('click', e=>{
      lbImg.src = img.src;
      lb.style.display = 'flex';
      lb.setAttribute('aria-hidden','false');
    });
  });
  document.getElementById('lb-close')?.addEventListener('click', ()=>{
    lb.style.display='none'; lb.setAttribute('aria-hidden','true'); lbImg.src='';
  });
  lb.addEventListener('click', (e)=>{ if(e.target===lb) { lb.style.display='none'; lb.setAttribute('aria-hidden','true'); lbImg.src=''; }});

  // Simple form validation & AJAX simulation (for enquiry page)
  const enquiryForm = document.querySelector('#enquiry-form');
  if(enquiryForm){
    enquiryForm.addEventListener('submit', async function(e){
      e.preventDefault();
      // simple validation
      const name = this.name.value.trim();
      const phone = this.phone.value.trim();
      const type = this.type.value;
      if(!name || !phone){ alert('Please enter name and phone.'); return; }
      // simulate AJAX
      const payload = {name,phone,type,message:this.message.value};
      // Replace URL with your server endpoint when available
      try{
        // simulate network
        await new Promise(res=>setTimeout(res,600));
        alert('Enquiry submitted — we will contact you soon.');
        this.reset();
      }catch(err){ alert('Submission failed.'); }
    });
  }
});
