document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Setup Intersection Observer for smooth scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Observe all elements with fade-in class
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // Setup ZIP Package downloader
  const downloadBtn = document.getElementById('download-zip');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', async () => {
      const originalText = downloadBtn.innerHTML;
      downloadBtn.innerHTML = 'Packaging ZIP...';
      
      try {
        const zip = new JSZip();
        
        // Fetch the raw files we want to package
        const [html, css, js] = await Promise.all([
          fetch('/').then(r => r.text()),
          fetch('/style.css').then(r => r.text()),
          fetch('/script.js').then(r => r.text())
        ]);
        
        // Add them to the ZIP archive
        zip.file("index.html", html);
        zip.file("style.css", css);
        zip.file("script.js", js);
        
        // Generate and prompt download
        const content = await zip.generateAsync({ type: "blob" });
        saveAs(content, "padmavathi-portfolio.zip");
        
        downloadBtn.innerHTML = originalText;
      } catch (err) {
        console.error(err);
        alert("Could not generate ZIP automatically. Ensure JSZip and FileSaver are loaded.");
        downloadBtn.innerHTML = originalText;
      }
    });
  }
});