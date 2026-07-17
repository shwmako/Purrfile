  // ============ ESTADO ============
  let highlights = [
    { id: 1, name: 'books', img: null },
    { id: 2, name: 'ootd', img: null },
    { id: 3, name: 'moments', img: null }
  ];
  let nextHighlightId = 4;

  // ============ TOGGLE CLARO/OSCURO DEL PREVIEW ============
  const pills = document.querySelectorAll('.toggle-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const isDark = pill.textContent.trim() === 'Dark';
      document.body.classList.toggle('dark-preview', isDark);
    });
  });

  // ============ FOTO DE PERFIL ============
  const avatarBtn = document.getElementById('avatarBtn');
  const avatarInput = document.getElementById('avatarInput');
  const avatarPreview = document.getElementById('avatarPreview');
  const previewAvatar = document.getElementById('preview-avatar');

  avatarBtn.addEventListener('click', () => avatarInput.click());

  avatarInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = ev.target.result;
      avatarPreview.innerHTML = `<img src="${url}" alt="avatar">`;
      avatarPreview.style.border = 'none';
      previewAvatar.innerHTML = `<img src="${url}" alt="avatar">`;
    };
    reader.readAsDataURL(file);
  });

  // ============ CAMPOS DE TEXTO EN VIVO ============
  const usernameInput = document.getElementById('usernameInput');
  const displayNameInput = document.getElementById('displayNameInput');
  const bioInput = document.getElementById('bioInput');
  const postsCountInput = document.getElementById('postsCountInput');
  const followersInput = document.getElementById('followersInput');
  const followingInput = document.getElementById('followingInput');

  const previewUsername = document.getElementById('preview-username');
  const previewDisplayName = document.getElementById('preview-displayname');
  const previewBio = document.getElementById('preview-bio');
  const previewPostsCount = document.getElementById('preview-posts-count');
  const previewFollowers = document.getElementById('preview-followers');
  const previewFollowing = document.getElementById('preview-following');

  usernameInput.addEventListener('input', () => {
    previewUsername.textContent = usernameInput.value || 'usuario';
  });

  displayNameInput.addEventListener('input', () => {
    previewDisplayName.textContent = displayNameInput.value;
  });

  bioInput.addEventListener('input', () => {
    // Convertimos saltos de línea reales en <br> para que se vea igual que en IG
    previewBio.innerHTML = bioInput.value
      .split('\n')
      .map(line => line.replace(/&/g, '&amp;').replace(/</g, '&lt;'))
      .join('<br>');
  });

  postsCountInput.addEventListener('input', () => {
    previewPostsCount.textContent = postsCountInput.value;
  });

  followersInput.addEventListener('input', () => {
    previewFollowers.textContent = followersInput.value;
  });

  followingInput.addEventListener('input', () => {
    previewFollowing.textContent = followingInput.value;
  });

  // ============ DESTACADAS DINÁMICAS ============
  const highlightsList = document.getElementById('highlightsList');
  const highlightInput = document.getElementById('highlightInput');
  const addHighlightBtn = document.getElementById('addHighlightBtn');
  const previewHighlights = document.getElementById('preview-highlights');

  function renderHighlightsEditor() {
    highlightsList.innerHTML = '';
    highlights.forEach(h => {
      const item = document.createElement('div');
      item.className = 'highlight-item';
      item.innerHTML = `
        <div class="highlight-item-thumb">${h.img ? `<img src="${h.img}" alt="destacada">` : ''}</div>
        <input type="text" value="${h.name.replace(/"/g,'&quot;')}" data-id="${h.id}" class="highlight-name-input" placeholder="Nombre">
        <button class="highlight-item-remove" data-id="${h.id}" title="Eliminar">×</button>
      `;
      highlightsList.appendChild(item);
    });

    // Listeners de nombre editable
    document.querySelectorAll('.highlight-name-input').forEach(input => {
      input.addEventListener('input', (e) => {
        const id = parseInt(e.target.dataset.id);
        const h = highlights.find(x => x.id === id);
        if (h) h.name = e.target.value;
        renderHighlightsPreview();
      });
      // Click en el thumb del item para poder cambiar SU imagen específica
      input.parentElement.querySelector('.highlight-item-thumb').addEventListener('click', () => {
        highlightInput.dataset.editingId = id_of(input);
        highlightInput.click();
      });
    });

    function id_of(input) { return input.dataset.id; }

    // Listeners de eliminar
    document.querySelectorAll('.highlight-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        highlights = highlights.filter(x => x.id !== id);
        renderHighlightsEditor();
        renderHighlightsPreview();
      });
    });
  }

  function renderHighlightsPreview() {
    previewHighlights.innerHTML = '';
    highlights.forEach(h => {
      const el = document.createElement('div');
      el.className = 'ig-highlight';
      el.innerHTML = `
        <div class="ig-highlight-circle">${h.img ? `<img src="${h.img}" alt="${h.name}">` : ''}</div>
        <span>${h.name || ''}</span>
      `;
      previewHighlights.appendChild(el);
    });
  }

  addHighlightBtn.addEventListener('click', () => {
    const newH = { id: nextHighlightId++, name: 'nueva', img: null };
    highlights.push(newH);
    renderHighlightsEditor();
    renderHighlightsPreview();
    highlightInput.dataset.editingId = newH.id;
    highlightInput.click();
  });

  highlightInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const editingId = parseInt(highlightInput.dataset.editingId);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const h = highlights.find(x => x.id === editingId);
      if (h) h.img = ev.target.result;
      renderHighlightsEditor();
      renderHighlightsPreview();
    };
    reader.readAsDataURL(file);
    highlightInput.value = '';
  });

  renderHighlightsEditor();
  renderHighlightsPreview();

  // ============ TOGGLE MOSTRAR/OCULTAR POSTS ============
  const showPostsToggle = document.getElementById('showPostsToggle');
  const previewPostsArea = document.getElementById('preview-posts-area');

  function renderPostsArea() {
    if (showPostsToggle.checked) {
      previewPostsArea.innerHTML = `
        <div class="ig-grid">
          <div></div><div></div><div></div>
          <div></div><div></div><div></div>
          <div></div><div></div><div></div>
        </div>
      `;
    } else {
      previewPostsArea.innerHTML = `
        <div class="no-posts-block">
          <div class="no-posts-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          </div>
          <h3>No Posts Yet</h3>
        </div>
      `;
    }
  }

  showPostsToggle.addEventListener('change', renderPostsArea);
  renderPostsArea();

  // ============ DESCARGAR CAPTURA ============
  document.getElementById('downloadBtn').addEventListener('click', () => {
    const btn = document.getElementById('downloadBtn');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Generando...';
    btn.disabled = true;

    const captureTarget = document.getElementById('phoneCapture');

    html2canvas(captureTarget, {
      backgroundColor: null,
      scale: 4,              // resolución alta real (4x el tamaño en pantalla)
      useCORS: true,
      allowTaint: false,
      imageTimeout: 0,
      logging: false,
      onclone: (clonedDoc) => {
        // Aseguramos que las imágenes de fondo no se vean borrosas por interpolación
        const allEls = clonedDoc.querySelectorAll('*');
        allEls.forEach(el => {
          el.style.imageRendering = 'high-quality';
        });
      }
    }).then(canvas => {
      const link = document.createElement('a');
      link.download = 'purrfile-preview.png';
      link.href = canvas.toDataURL('image/png', 1.0); // calidad máxima, sin compresión
      link.click();
      btn.innerHTML = originalText;
      btn.disabled = false;
    }).catch(err => {
      console.error('Error generando la captura:', err);
      btn.innerHTML = originalText;
      btn.disabled = false;
    });
  });