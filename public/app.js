class PixelEditor {
    constructor() {
        this.width = 16;
        this.height = 16;
        this.pixels = [];
        this.currentTool = 'brush';
        this.currentColor = '#000000';
        this.palette = ['#FF0000','#00FF00','#0000FF','#FFFF00','#FF00FF','#00FFFF','#000000','#FFFFFF'];
        this.isDrawing = false;
        this.currentArtworkId = null;
        
        this.history = [];
        this.historyIndex = -1;
        this.maxHistorySize = 50;
        this.isHistoryOperation = false;
        this.lastAction = null;
        this.changedPixels = new Set();

        this.templates = PixelTemplates.templates;
        this.recommendedPalettes = PixelTemplates.recommendedPalettes;
        this.currentCategory = '全部';
        this.currentDifficulty = '全部';
        this.currentSort = '热度';
        this.searchQuery = '';
        this.paletteSearchQuery = '';

        this.init();
    }

    init() {
        this.createCanvas();
        this.initPalette();
        this.bindEvents();
        this.saveState();
        this.renderRecommendedPalettes();
    }

    saveState(changedPixels = null) {
        if (this.isHistoryOperation) return;

        if (this.historyIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.historyIndex + 1);
        }

        const useIncremental = changedPixels && this.history.length > 0;
        
        let stateData;
        if (useIncremental) {
            stateData = {
                isIncremental: true,
                changes: changedPixels,
                width: this.width,
                height: this.height,
                palette: [...this.palette],
                currentColor: this.currentColor
            };
        } else {
            stateData = {
                isIncremental: false,
                pixels: this.pixels.map(row => [...row]),
                width: this.width,
                height: this.height,
                palette: [...this.palette],
                currentColor: this.currentColor
            };
        }

        this.history.push(stateData);

        if (this.history.length > this.maxHistorySize) {
            this.history.shift();
        }
        this.historyIndex = this.history.length - 1;

        this.updateHistoryButtons();
    }

    undo() {
        if (this.historyIndex <= 0) return;

        this.isHistoryOperation = true;
        const currentState = this.history[this.historyIndex];
        
        if (currentState.isIncremental) {
            this.applyChanges(currentState.changes, true);
        }
        
        this.historyIndex--;
        const prevState = this.history[this.historyIndex];
        if (!currentState.isIncremental || !prevState.isIncremental) {
            this.restoreState(prevState);
        }
        
        this.isHistoryOperation = false;
        this.updateHistoryButtons();
    }

    redo() {
        if (this.historyIndex >= this.history.length - 1) return;

        this.isHistoryOperation = true;
        this.historyIndex++;
        const state = this.history[this.historyIndex];
        
        if (state.isIncremental) {
            this.applyChanges(state.changes, false);
        } else {
            this.restoreState(state);
        }
        
        this.isHistoryOperation = false;
        this.updateHistoryButtons();
    }

    applyChanges(changes, isUndo) {
        const canvas = document.getElementById('pixelCanvas');
        changes.forEach(change => {
            const { x, y, oldColor, newColor } = change;
            const color = isUndo ? oldColor : newColor;
            if (y < this.height && x < this.width) {
                this.pixels[y][x] = color;
                const pixel = canvas.children[y * this.width + x];
                if (pixel) {
                    pixel.style.backgroundColor = color;
                }
            }
        });
    }

    restoreState(state) {
        this.width = state.width;
        this.height = state.height;
        this.palette = [...state.palette];
        if (state.currentColor) {
            this.currentColor = state.currentColor;
        }
        
        document.getElementById('gridWidth').value = this.width;
        document.getElementById('gridHeight').value = this.height;

        this.createCanvas();
        this.initPalette();
        
        const canvas = document.getElementById('pixelCanvas');
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                this.pixels[y][x] = state.pixels[y][x];
                const pixel = canvas.children[y * this.width + x];
                pixel.style.backgroundColor = state.pixels[y][x];
            }
        }
    }

    updateHistoryButtons() {
        const undoBtn = document.getElementById('undoBtn');
        const redoBtn = document.getElementById('redoBtn');
        undoBtn.disabled = this.historyIndex <= 0;
        redoBtn.disabled = this.historyIndex >= this.history.length - 1;
        
        this.updateMemoryStats();
    }

    estimateMemory() {
        let totalBytes = 0;
        let incrementalCount = 0;
        let fullCount = 0;

        this.history.forEach(state => {
            if (state.isIncremental) {
                incrementalCount++;
                state.changes.forEach(change => {
                    totalBytes += 8 + change.oldColor.length * 2 + change.newColor.length * 2;
                });
            } else {
                fullCount++;
                const pixels = state.width * state.height;
                totalBytes += pixels * 28;
            }
            totalBytes += state.palette.length * 28;
        });

        return {
            totalBytes,
            incrementalCount,
            fullCount,
            totalStates: this.history.length
        };
    }

    updateMemoryStats() {
        const stats = this.estimateMemory();
        const statsEl = document.getElementById('memoryStats');
        if (!statsEl) return;

        const formatBytes = (bytes) => {
            if (bytes < 1024) return bytes + ' B';
            if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
            return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
        };

        const fullMemory = this.history.length * this.width * this.height * 28;
        const saving = fullMemory > 0 ? ((fullMemory - stats.totalBytes) / fullMemory * 100).toFixed(1) : 0;

        statsEl.innerHTML = `
            <div style="display: flex; gap: 20px; font-size: 12px; color: #666;">
                <span>📊 历史记录: ${stats.totalStates}</span>
                <span>📝 增量记录: ${stats.incrementalCount}</span>
                <span>🗄️ 全量记录: ${stats.fullCount}</span>
                <span>💾 内存: ${formatBytes(stats.totalBytes)}</span>
                <span>📉 节省: ${saving}%</span>
            </div>
        `;
    }

    renderRecommendedPalettes() {
        const paletteList = document.getElementById('paletteList');
        paletteList.innerHTML = '';

        let filteredPalettes = this.recommendedPalettes;

        if (this.paletteSearchQuery) {
            const query = this.paletteSearchQuery.toLowerCase();
            filteredPalettes = filteredPalettes.filter(p => 
                p.name.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query) ||
                (p.tags && p.tags.some(tag => tag.toLowerCase().includes(query)))
            );
        }

        filteredPalettes.forEach(palette => {
            const paletteItem = document.createElement('div');
            paletteItem.className = 'palette-item';
            const tagsHtml = palette.tags ? palette.tags.map(tag => `<span class="palette-tag">${tag}</span>`).join('') : '';
            paletteItem.innerHTML = `
                <div class="palette-item-colors">
                    ${palette.colors.map(c => `<div class="palette-color-dot" style="background-color: ${c}"></div>`).join('')}
                </div>
                <div class="palette-item-info">
                    <div class="palette-item-name">${palette.name}</div>
                    <div class="palette-item-desc">${palette.description}</div>
                    <div class="palette-item-tags">${tagsHtml}</div>
                </div>
            `;
            paletteItem.onclick = () => this.applyPalette(palette);
            paletteList.appendChild(paletteItem);
        });
    }

    applyPalette(paletteData) {
        this.palette = [...paletteData.colors];
        this.currentColor = paletteData.colors[0];
        this.initPalette();
        this.saveState();
    }

    openTemplatesModal() {
        document.getElementById('templatesModal').style.display = 'block';
        this.renderTemplates();
    }

    closeTemplatesModal() {
        document.getElementById('templatesModal').style.display = 'none';
    }

    renderTemplates() {
        const templateGrid = document.getElementById('templateGrid');
        templateGrid.innerHTML = '';

        let filteredTemplates = this.templates;

        if (this.currentCategory !== '全部') {
            filteredTemplates = filteredTemplates.filter(t => t.category === this.currentCategory);
        }

        if (this.currentDifficulty !== '全部') {
            filteredTemplates = filteredTemplates.filter(t => t.difficulty === this.currentDifficulty);
        }

        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            filteredTemplates = filteredTemplates.filter(t => 
                t.name.toLowerCase().includes(query) ||
                t.tags.some(tag => tag.toLowerCase().includes(query))
            );
        }

        filteredTemplates = this.sortTemplates(filteredTemplates);

        filteredTemplates.forEach(template => {
            const templateCard = document.createElement('div');
            templateCard.className = 'template-card';
            
            const previewCanvas = document.createElement('canvas');
            previewCanvas.width = 96;
            previewCanvas.height = 96;
            const ctx = previewCanvas.getContext('2d');
            
            const pixelSize = 96 / template.width;
            for (let y = 0; y < template.height; y++) {
                for (let x = 0; x < template.width; x++) {
                    ctx.fillStyle = template.pixels[y][x];
                    ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
                }
            }

            const tagsHtml = template.tags.map(tag => `<span class="template-tag">${tag}</span>`).join('');

            templateCard.innerHTML = `
                <div class="template-preview"></div>
                <div class="template-info">
                    <div class="template-name">${template.name}</div>
                    <div class="template-category">${template.category}</div>
                    <div class="template-size">${template.width}×${template.height}</div>
                    <div class="template-tags">${tagsHtml}</div>
                    <div class="template-difficulty difficulty-${template.difficulty}">${template.difficulty}</div>
                    <div class="template-popularity">★ ${template.popularity}</div>
                </div>
            `;
            templateCard.querySelector('.template-preview').appendChild(previewCanvas);
            templateCard.onclick = () => this.applyTemplate(template);
            templateGrid.appendChild(templateCard);
        });
    }

    sortTemplates(templates) {
        const sorted = [...templates];
        switch (this.currentSort) {
            case '热度':
                sorted.sort((a, b) => b.popularity - a.popularity);
                break;
            case '名称':
                sorted.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case '难度':
                const difficultyOrder = { '简单': 1, '中等': 2, '困难': 3 };
                sorted.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
                break;
        }
        return sorted;
    }

    applyTemplate(template) {
        this.width = template.width;
        this.height = template.height;
        this.palette = [...template.palette];
        this.currentColor = template.palette[0];
        this.currentArtworkId = null;

        document.getElementById('gridWidth').value = this.width;
        document.getElementById('gridHeight').value = this.height;
        document.getElementById('artworkName').value = template.name;

        this.createCanvas();
        this.initPalette();

        for (let y = 0; y < template.height; y++) {
            for (let x = 0; x < template.width; x++) {
                this.pixels[y][x] = template.pixels[y][x];
                const canvas = document.getElementById('pixelCanvas');
                const pixel = canvas.children[y * this.width + x];
                pixel.style.backgroundColor = template.pixels[y][x];
            }
        }

        this.history = [];
        this.historyIndex = -1;
        this.saveState();
        this.closeTemplatesModal();
    }

    createCanvas() {
        const canvas = document.getElementById('pixelCanvas');
        canvas.innerHTML = '';
        canvas.style.gridTemplateColumns = `repeat(${this.width}, 20px)`;
        canvas.style.gridTemplateRows = `repeat(${this.height}, 20px)`;

        this.pixels = [];
        for (let y = 0; y < this.height; y++) {
            this.pixels[y] = [];
            for (let x = 0; x < this.width; x++) {
                const pixel = document.createElement('div');
                pixel.className = 'pixel';
                pixel.dataset.x = x;
                pixel.dataset.y = y;
                canvas.appendChild(pixel);
                this.pixels[y][x] = '#FFFFFF';
            }
        }
    }

    initPalette() {
        const paletteEl = document.getElementById('palette');
        paletteEl.innerHTML = '';
        this.palette.forEach((color, index) => {
            this.addColorToPalette(color, index === 0);
        });
    }

    addColorToPalette(color, select = false) {
        const paletteEl = document.getElementById('palette');
        const colorEl = document.createElement('div');
        colorEl.className = 'palette-color';
        if (select) colorEl.classList.add('selected');
        colorEl.style.backgroundColor = color;
        colorEl.dataset.color = color;

        const deleteBtn = document.createElement('span');
        deleteBtn.className = 'delete-color';
        deleteBtn.textContent = '×';
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            this.removeColorFromPalette(color);
        };

        colorEl.appendChild(deleteBtn);
        colorEl.onclick = () => this.selectColor(color);
        paletteEl.appendChild(colorEl);

        if (select) {
            this.currentColor = color;
        }
    }

    removeColorFromPalette(color) {
        if (this.palette.length <= 1) return;
        this.palette = this.palette.filter(c => c !== color);
        this.initPalette();
        if (this.currentColor === color) {
            this.selectColor(this.palette[0]);
        }
    }

    selectColor(color) {
        this.currentColor = color;
        document.querySelectorAll('.palette-color').forEach(el => {
            el.classList.toggle('selected', el.dataset.color === color);
        });
    }

    bindEvents() {
        const canvas = document.getElementById('pixelCanvas');

        canvas.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('pixel')) {
                this.isDrawing = true;
                this.changedPixels.clear();
                this.applyTool(e.target);
            }
        });

        canvas.addEventListener('mousemove', (e) => {
            if (this.isDrawing && e.target.classList.contains('pixel')) {
                this.applyTool(e.target);
            }
        });

        document.addEventListener('mouseup', () => {
            if (this.isDrawing) {
                this.isDrawing = false;
                if (this.changedPixels.size > 0) {
                    this.saveState();
                }
            }
        });

        document.getElementById('brushTool').onclick = () => this.selectTool('brush');
        document.getElementById('eraserTool').onclick = () => this.selectTool('eraser');
        document.getElementById('fillTool').onclick = () => this.selectTool('fill');

        document.getElementById('undoBtn').onclick = () => this.undo();
        document.getElementById('redoBtn').onclick = () => this.redo();

        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'z') {
                    e.preventDefault();
                    if (e.shiftKey) {
                        this.redo();
                    } else {
                        this.undo();
                    }
                } else if (e.key === 'y') {
                    e.preventDefault();
                    this.redo();
                }
            }
        });

        document.getElementById('resizeBtn').onclick = () => {
            const newWidth = parseInt(document.getElementById('gridWidth').value);
            const newHeight = parseInt(document.getElementById('gridHeight').value);
            if (newWidth >= 4 && newWidth <= 64 && newHeight >= 4 && newHeight <= 64) {
                this.resizeCanvas(newWidth, newHeight);
            }
        };

        document.getElementById('addColorBtn').onclick = () => {
            const color = document.getElementById('colorPicker').value;
            if (!this.palette.includes(color)) {
                this.palette.push(color);
                this.addColorToPalette(color, true);
                this.saveState();
            }
        };

        document.getElementById('colorPicker').onchange = (e) => {
            this.currentColor = e.target.value;
        };

        const paletteSearch = document.getElementById('paletteSearch');
        if (paletteSearch) {
            paletteSearch.oninput = (e) => {
                this.paletteSearchQuery = e.target.value;
                this.renderRecommendedPalettes();
            };
        }

        document.getElementById('saveBtn').onclick = () => this.saveArtwork();
        document.getElementById('loadBtn').onclick = () => this.loadArtworkList();
        document.getElementById('exportBtn').onclick = () => this.exportPNG();
        document.getElementById('templatesBtn').onclick = () => this.openTemplatesModal();

        document.getElementById('categoryFilter').onchange = (e) => {
            this.currentCategory = e.target.value;
            this.renderTemplates();
        };

        const difficultyFilter = document.getElementById('difficultyFilter');
        if (difficultyFilter) {
            difficultyFilter.onchange = (e) => {
                this.currentDifficulty = e.target.value;
                this.renderTemplates();
            };
        }

        const sortFilter = document.getElementById('sortFilter');
        if (sortFilter) {
            sortFilter.onchange = (e) => {
                this.currentSort = e.target.value;
                this.renderTemplates();
            };
        }

        document.getElementById('templateSearch').oninput = (e) => {
            this.searchQuery = e.target.value;
            this.renderTemplates();
        };

        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.onclick = () => {
                document.getElementById('loadModal').style.display = 'none';
                document.getElementById('templatesModal').style.display = 'none';
            };
        });

        window.onclick = (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        };
    }

    selectTool(tool) {
        this.currentTool = tool;
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(`${tool}Tool`).classList.add('active');
    }

    applyTool(pixel) {
        const x = parseInt(pixel.dataset.x);
        const y = parseInt(pixel.dataset.y);

        switch (this.currentTool) {
            case 'brush':
                this.setPixel(x, y, this.currentColor);
                break;
            case 'eraser':
                this.setPixel(x, y, '#FFFFFF');
                break;
            case 'fill':
                this.trackedChanges = [];
                this.floodFill(x, y, this.pixels[y][x], this.currentColor);
                this.saveState(this.trackedChanges);
                break;
        }
    }

    setPixel(x, y, color) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
        const oldColor = this.pixels[y][x];
        if (oldColor === color) return;

        this.pixels[y][x] = color;
        const canvas = document.getElementById('pixelCanvas');
        const pixel = canvas.children[y * this.width + x];
        pixel.style.backgroundColor = color;
        
        if (this.trackedChanges) {
            this.trackedChanges.push({ x, y, oldColor, newColor: color });
        }
    }

    floodFill(x, y, targetColor, replacementColor) {
        if (targetColor === replacementColor) return;
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
        if (this.pixels[y][x] !== targetColor) return;

        const oldColor = this.pixels[y][x];
        this.pixels[y][x] = replacementColor;
        const canvas = document.getElementById('pixelCanvas');
        const pixel = canvas.children[y * this.width + x];
        pixel.style.backgroundColor = replacementColor;
        
        if (this.trackedChanges) {
            this.trackedChanges.push({ x, y, oldColor, newColor: replacementColor });
        }

        this.floodFill(x + 1, y, targetColor, replacementColor);
        this.floodFill(x - 1, y, targetColor, replacementColor);
        this.floodFill(x, y + 1, targetColor, replacementColor);
        this.floodFill(x, y - 1, targetColor, replacementColor);
    }

    resizeCanvas(newWidth, newHeight) {
        const oldPixels = this.pixels.map(row => [...row]);
        this.width = newWidth;
        this.height = newHeight;
        this.createCanvas();

        for (let y = 0; y < Math.min(oldPixels.length, this.height); y++) {
            for (let x = 0; x < Math.min(oldPixels[y].length, this.width); x++) {
                this.pixels[y][x] = oldPixels[y][x];
                const canvas = document.getElementById('pixelCanvas');
                const pixel = canvas.children[y * this.width + x];
                pixel.style.backgroundColor = oldPixels[y][x];
            }
        }
        this.saveState();
    }

    async saveArtwork() {
        const name = document.getElementById('artworkName').value || '未命名作品';
        
        const artworkData = {
            name,
            pixels: this.pixels,
            palette: this.palette,
            width: this.width,
            height: this.height,
            currentColor: this.currentColor
        };

        try {
            let response;
            if (this.currentArtworkId) {
                response = await fetch(`/api/artworks/${this.currentArtworkId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(artworkData)
                });
            } else {
                response = await fetch('/api/artworks', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(artworkData)
                });
            }

            if (response.ok) {
                const result = await response.json();
                this.currentArtworkId = result.id;
                alert('保存成功！');
            } else {
                alert('保存失败！');
            }
        } catch (error) {
            console.error('保存错误:', error);
            alert('保存失败：' + error.message);
        }
    }

    async loadArtworkList() {
        try {
            const response = await fetch('/api/artworks');
            const artworks = await response.json();
            const listEl = document.getElementById('artworkList');
            
            if (artworks.length === 0) {
                listEl.innerHTML = '<div class="empty-list">暂无保存的作品</div>';
            } else {
                listEl.innerHTML = '';
                artworks.forEach(artwork => {
                    const item = document.createElement('div');
                    item.className = 'artwork-item';
                    item.innerHTML = `
                        <div class="artwork-info">
                            <div class="artwork-name">${artwork.name}</div>
                            <div class="artwork-date">${new Date(artwork.createdAt).toLocaleString('zh-CN')}</div>
                        </div>
                        <button class="delete-artwork" data-id="${artwork.id}">删除</button>
                    `;
                    
                    item.onclick = (e) => {
                        if (!e.target.classList.contains('delete-artwork')) {
                            this.loadArtwork(artwork.id);
                        }
                    };

                    item.querySelector('.delete-artwork').onclick = (e) => {
                        e.stopPropagation();
                        this.deleteArtwork(artwork.id);
                    };

                    listEl.appendChild(item);
                });
            }

            document.getElementById('loadModal').style.display = 'block';
        } catch (error) {
            console.error('加载列表错误:', error);
            alert('加载失败：' + error.message);
        }
    }

    async loadArtwork(id) {
        try {
            const response = await fetch(`/api/artworks/${id}`);
            const artwork = await response.json();

            this.width = artwork.width;
            this.height = artwork.height;
            this.palette = [...artwork.palette];
            this.currentArtworkId = artwork.id;
            if (artwork.currentColor) {
                this.currentColor = artwork.currentColor;
            }

            document.getElementById('artworkName').value = artwork.name;
            document.getElementById('gridWidth').value = artwork.width;
            document.getElementById('gridHeight').value = artwork.height;

            this.createCanvas();
            this.initPalette();

            for (let y = 0; y < artwork.height; y++) {
                for (let x = 0; x < artwork.width; x++) {
                    this.pixels[y][x] = artwork.pixels[y][x];
                    const canvas = document.getElementById('pixelCanvas');
                    const pixel = canvas.children[y * this.width + x];
                    pixel.style.backgroundColor = artwork.pixels[y][x];
                }
            }

            this.history = [];
            this.historyIndex = -1;
            this.saveState();

            document.getElementById('loadModal').style.display = 'none';
            alert('加载成功！');
        } catch (error) {
            console.error('加载错误:', error);
            alert('加载失败：' + error.message);
        }
    }

    async deleteArtwork(id) {
        if (!confirm('确定要删除这个作品吗？')) return;

        try {
            await fetch(`/api/artworks/${id}`, { method: 'DELETE' });
            if (this.currentArtworkId === id) {
                this.currentArtworkId = null;
            }
            this.loadArtworkList();
        } catch (error) {
            console.error('删除错误:', error);
            alert('删除失败：' + error.message);
        }
    }

    exportPNG() {
        const scale = 20;
        const canvas = document.createElement('canvas');
        canvas.width = this.width * scale;
        canvas.height = this.height * scale;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const colorRects = new Map();
        for (let y = 0; y < this.height; y++) {
            let x = 0;
            while (x < this.width) {
                const color = this.pixels[y][x];
                let width = 1;
                while (x + width < this.width && this.pixels[y][x + width] === color) {
                    width++;
                }
                
                if (!colorRects.has(color)) {
                    colorRects.set(color, []);
                }
                colorRects.get(color).push({
                    x: x * scale,
                    y: y * scale,
                    width: width * scale,
                    height: scale
                });
                
                x += width;
            }
        }

        colorRects.forEach((rects, color) => {
            ctx.fillStyle = color;
            rects.forEach(rect => {
                ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
            });
        });

        const link = document.createElement('a');
        link.download = `${document.getElementById('artworkName').value || 'pixel-art'}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PixelEditor();
});
