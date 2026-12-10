const roomBlocks = new Set([2, 10, 11, 23, 29, 30, 37, 46, 54, 55, 62]);
const pathBlocks = new Set([6, 13, 17, 21, 22, 29, 34]);
const shortlist = new Set([16, 33, 49, 52, 67, 72, 88, 110]);
const motifs = {
    room: { count: 64, blocks: roomBlocks, primaryBlock: 10, target: 36 },
    poster: { count: 64, blocks: new Set([1, 2, 5, 9, 14, 16, 22, 23, 25, 26, 44, 47, 55]), primaryBlock: 22, target: 20 },
    path: { count: 35, blocks: pathBlocks, target: 12 },
    data: { count: 120, selected: shortlist },
};

for (const field of document.querySelectorAll('[data-motif]')) {
    const motif = motifs[field.dataset.motif];
    const tiles = document.createDocumentFragment();
    for (let index = 0; index < motif.count; index++) {
        const tile = document.createElement('span');
        tile.className = 'tile';
        if (motif.blocks?.has(index)) tile.classList.add('block');
        if (index === motif.primaryBlock) tile.classList.add('priority');
        if (index === motif.target) tile.classList.add('target');
        if (motif.selected?.has(index)) tile.classList.add('selected');
        tiles.append(tile);
    }
    field.append(tiles);
}

for (const guides of document.querySelectorAll('.frame-guides')) {
    for (let column = 0; column < 12; column++) guides.append(document.createElement('span'));
}

const toggle = document.querySelector('#toggle-grid');
toggle.addEventListener('click', () => {
    const isVisible = document.querySelector('#planche').classList.toggle('show-grid');
    toggle.setAttribute('aria-pressed', String(isVisible));
});
