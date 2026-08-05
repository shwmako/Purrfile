  // ============ ESTADO ============
  let highlights = [
    { id: 1, name: 'books', img: null },
    { id: 2, name: 'ootd', img: null },
    { id: 3, name: 'moments', img: null }
  ];
  let nextHighlightId = 4;

  // ============ TOGGLE CLARO/OSCURO DEL PREVIEW ============
  const themeToggleEls = document.querySelectorAll('.theme-toggle:not(#viewModeToggle) .toggle-pill');
  themeToggleEls.forEach(pill => {
    pill.addEventListener('click', () => {
      themeToggleEls.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const isDark = pill.textContent.trim() === 'Dark';
      document.body.classList.toggle('dark-preview', isDark);
    });
  });

  // ============ TOGGLE VISTA: PROPIETARIO / VISITANTE ============
  const viewModeToggle = document.getElementById('viewModeToggle');
  const viewModePills = viewModeToggle.querySelectorAll('.toggle-pill');
  const previewActionButtons = document.getElementById('preview-action-buttons');
  const previewReelsTab = document.getElementById('preview-reels-tab');

  function renderActionButtons(mode) {
    if (mode === 'visitor') {
      previewActionButtons.innerHTML = `
        <div class="ig-btn ig-btn-edit">Follow</div>
        <div class="ig-btn ig-btn-share">Message</div>
      `;
      previewReelsTab.style.display = 'none';
    } else {
      previewActionButtons.innerHTML = `
        <div class="ig-btn ig-btn-edit">Edit profile</div>
        <div class="ig-btn ig-btn-share">Share profile</div>
        <div class="ig-btn ig-btn-icon" id="preview-people-btn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
  <path d="M4 14V8a1 1 0 0 1 2 0v6a1 1 0 1 1-2 0Z" />
  <path d="M8 10a1 1 0 1 1 0 2H2a1 1 0 1 1 0-2h6Zm9.5-2.5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Zm2 0a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm-4.501 5.667c3.147 0 5.945 1.495 7.61 3.801.889 1.231.185 2.837-1.18 3.215-1.34.372-3.549.817-6.429.817-2.878 0-5.091-.447-6.44-.822-1.37-.38-2.048-1.995-1.17-3.212 1.666-2.305 4.463-3.8 7.609-3.8Zm0 2c-2.51 0-4.702 1.191-5.987 2.971-.01.015-.012.024-.012.024 0 .003 0 .01.004.02s.012.023.024.035c.012.01.032.025.068.035C10.297 18.585 12.33 19 15 19c2.674 0 4.7-.413 5.895-.744a.182.182 0 0 0 .076-.038.096.096 0 0 0 .025-.038.044.044 0 0 0 .004-.017s0-.008-.012-.024c-1.285-1.78-3.478-2.972-5.989-2.972Z" />
</svg></div>
      `;
      previewReelsTab.style.display = '';
    }
  }

  viewModePills.forEach(pill => {
    pill.addEventListener('click', () => {
      viewModePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderActionButtons(pill.dataset.mode);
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

  // ============ GRID DE POSTS DINÁMICO ============
  let posts = [];
  let nextPostId = 1;
  let draggedPostId = null;

  const showPostsToggle = document.getElementById('showPostsToggle');
  const previewPostsArea = document.getElementById('preview-posts-area');
  const postsFieldGroup = document.getElementById('postsFieldGroup');
  const postsList = document.getElementById('postsList');
  const postInput = document.getElementById('postInput');
  const addPostBtn = document.getElementById('addPostBtn');

  function renderPostsEditor() {
    postsList.innerHTML = '';
    posts.forEach((p, idx) => {
      const item = document.createElement('div');
      item.className = 'post-item';
      item.draggable = true;
      item.dataset.id = p.id;
      item.innerHTML = `
        <img src="${p.img}" alt="post ${idx + 1}">
        <span class="post-item-order">${idx + 1}</span>
        <button class="post-item-remove" data-id="${p.id}" title="Remove">×</button>
      `;

      item.addEventListener('dragstart', () => {
        draggedPostId = p.id;
        item.classList.add('dragging');
      });
      item.addEventListener('dragend', () => {
        item.classList.remove('dragging');
        draggedPostId = null;
        document.querySelectorAll('.post-item').forEach(el => el.classList.remove('drag-over'));
      });
      item.addEventListener('dragover', (e) => {
        e.preventDefault();
        item.classList.add('drag-over');
      });
      item.addEventListener('dragleave', () => {
        item.classList.remove('drag-over');
      });
      item.addEventListener('drop', (e) => {
        e.preventDefault();
        item.classList.remove('drag-over');
        if (draggedPostId === null || draggedPostId === p.id) return;
        const fromIdx = posts.findIndex(x => x.id === draggedPostId);
        const toIdx = posts.findIndex(x => x.id === p.id);
        const [moved] = posts.splice(fromIdx, 1);
        posts.splice(toIdx, 0, moved);
        renderPostsEditor();
        renderPostsArea();
      });

      postsList.appendChild(item);
    });

    document.querySelectorAll('.post-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = parseInt(e.target.dataset.id);
        posts = posts.filter(x => x.id !== id);
        renderPostsEditor();
        renderPostsArea();
      });
    });
  }

  function renderPostsArea() {
    if (!showPostsToggle.checked || posts.length === 0) {
      previewPostsArea.innerHTML = `
        <div class="no-posts-block">
          <div class="no-posts-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          </div>
          <h3>No Posts Yet</h3>
        </div>
      `;
      return;
    }

    const cellsHtml = posts.map(p => `<div><img src="${p.img}" alt="post"></div>`).join('');
    previewPostsArea.innerHTML = `<div class="ig-grid">${cellsHtml}</div>`;
  }

  addPostBtn.addEventListener('click', () => postInput.click());

  postInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    let remaining = files.length;
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        posts.push({ id: nextPostId++, img: ev.target.result });
        remaining--;
        if (remaining === 0) {
          renderPostsEditor();
          renderPostsArea();
        }
      };
      reader.readAsDataURL(file);
    });

    postInput.value = '';
  });

  showPostsToggle.addEventListener('change', () => {
    postsFieldGroup.style.display = showPostsToggle.checked ? '' : 'none';
    renderPostsArea();
  });

  postsFieldGroup.style.display = showPostsToggle.checked ? '' : 'none';
  renderPostsEditor();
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