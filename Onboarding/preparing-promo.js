// A relief made of blue pins. The same pins rearrange for each preparation step.
const preparationArtwork = (() => {
  const phases = [
    ['Register', 'Creating your workspace',
      'M15 32 L48 14 L81 32 L48 50 Z M15 43 L48 61 L81 43 M15 55 L48 73 L81 55 M15 67 L48 85 L81 67'],
    ['Host', 'Finding a home for your data',
      'M81 48 A33 33 0 1 1 15 48 A33 33 0 1 1 81 48 M48 15 C25 31 25 65 48 81 C71 65 71 31 48 15 M17 39 Q48 51 79 39 M17 57 Q48 70 79 57'],
    ['Secure', 'Preparing your encryption key',
      'M43 44 A16 16 0 1 1 11 44 A16 16 0 1 1 43 44 Z M43 44 H85 M71 44 V54 M83 44 V60'],
    ['Set up', 'Setting up your modules',
      'M16 18 H39 V41 H16 Z M57 18 H80 V41 H57 Z M16 57 H39 V80 H16 Z M57 57 H80 V80 H57 Z M40 29 H56 M27 42 V56 M69 42 V56 M40 69 H56'],
    ['Verify', 'Waiting for module confirmations',
      'M19 28 L23 32 L31 22 M43 27 H77 M19 48 L23 52 L31 42 M43 47 H77 M19 68 L23 72 L31 62 M43 67 H77'],
    ['Ready', 'Checking everything is ready',
      'M48 12 L76 23 V47 Q76 68 48 84 Q20 68 20 47 V23 Z M34 46 L45 57 L65 35']
  ];
  const art=createCubeArtwork(document.getElementById('art'),phases.map(([, , path])=>path));
  function show(index, assembleFirst){
    document.getElementById('step').textContent=phases[index][1];
    document.getElementById('count').textContent='Step '+(index+1)+' of '+phases.length;
    art.show(index,assembleFirst);
  }
  return {show, label:index=>phases[index][0]};
})();
