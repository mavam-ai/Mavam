function showLevels() {
  const backgrounds = [
    ['Level 0 · Page', '--background', 'Page canvas behind panels and between sections.'],
    ['Level 1 · Panel', '--card', 'White panel in the light theme. Used for KPI Tile, Chart card and form cards.'],
    ['Level 2 · Secondary', '--secondary', 'Inset surface for grouped controls, including the track behind segmented tabs.']
  ];
  const shadows = [
    ['Level 1', '--shadow-1', 'Separates the selected segment from the surrounding track.'],
    ['Level 2', '--shadow-2', 'Lifts select options, chart tooltips and sidebar flyouts above their trigger.'],
    ['Level 3', '--shadow-3', 'Separates the sidebar, library search results and floating table actions from page content.'],
    ['Level 4', '--shadow-4', 'Creates a broad, soft shadow under KPI tiles, chart cards, form cards and dialogs.']
  ];

  function section(title, property, entries) {
    const rows = entries.map(([level, token, usage]) => {
      const css = property + ': var(' + token + ');';
      return '<tr><td><span aria-hidden="true" class="level-sample" style="' + css + '"></span></td>' +
        '<td>' + level + '</td><td><button type="button" class="code" data-copy="' + css +
        '" aria-label="Copy CSS for ' + token + '">' + token + '</button></td><td>' + usage + '</td></tr>';
    }).join('');
    return '<section><h2>' + title + '</h2><div class="levels-table-wrap"><table class="tokens" aria-label="' + title +
      '"><thead><tr><th>Example</th><th>Level</th><th>Token</th><th>Usage</th></tr></thead><tbody>' +
      rows + '</tbody></table></div></section>';
  }
  toc.replaceChildren();
  const backdrop = '<section><h2>Dialog backdrop</h2><div class="levels-table-wrap"><table class="tokens" aria-label="Dialog backdrop">'+
    '<thead><tr><th>Example</th><th>Colour / opacity</th><th>Token</th><th>Usage</th></tr></thead><tbody><tr>'+
    '<td><span class="level-backdrop-sample" aria-hidden="true"></span></td><td>#1C1D20 · 45%</td>'+
    '<td><button type="button" class="code" data-copy="background: var(--paint-rgb-28-29-32-45);" aria-label="Copy dialog backdrop CSS">--paint-rgb-28-29-32-45</button></td>'+
    '<td>Cover the viewport behind the modal in light and dark themes. Keep the dialog surface opaque. Blur: 0 px.</td></tr></tbody></table></div>'+
    '<p>The full-screen mobile dialog uses an opaque <code>--popover</code> backdrop at viewport widths up to 600 px. Compact mobile dialogs use the 45% dimming layer.</p>'+
    '<p>Recommended fade: 180 ms in, 160 ms out, in sync with the dialog. Apply the final opacity immediately for reduced motion. <a href="#motion">Motion</a> · <a href="#dialog">Dialog</a></p></section>';
  main.innerHTML = '<h1>Levels</h1>' + section('Background', 'background', backgrounds) + backdrop + section('Shadows', 'box-shadow', shadows);
}
