// Simple interactivity for the EcoPuntos MVP prototype
document.addEventListener('DOMContentLoaded', ()=>{
  const pins = document.querySelectorAll('.pin');
  const tachoTitle = document.getElementById('tachoTitle');
  const tachoStatus = document.getElementById('tachoStatus');
  const scanBtn = document.getElementById('scanBtn');
  const photoInput = document.getElementById('photoInput');
  const evidenceBtn = document.getElementById('evidenceBtn');
  const evidenceMsg = document.getElementById('evidenceMsg');
  const pointsEl = document.getElementById('points');
  const claimBtn = document.getElementById('claimBtn');
  const toastTpl = document.getElementById('toastTpl');
  let currentTacho = {id:'t1', status:'Disponible'};
  let points = 0;
  let lastScanVerified = false;

  pins.forEach(p=>p.addEventListener('click', ()=>{
    currentTacho.id = p.dataset.id;
    tachoTitle.textContent = p.textContent.split('\n')[0];
    tachoStatus.textContent = 'Estado: Disponible';
    showToast('Tacho seleccionado: '+currentTacho.id);
  }));

  scanBtn.addEventListener('click', ()=>{
    // Simulate sensor verification
    const sensorOk = Math.random() > 0.12; // 88% chance that the sensor detects real deposit
    if(!sensorOk){
      tachoStatus.textContent = 'Estado: Error de sensor - inténtelo de nuevo';
      showToast('Sensor no detectó depósito. Intenta otra vez');
      lastScanVerified = false;
      return;
    }
    lastScanVerified = true;
    points += 10;
    pointsEl.textContent = points + ' pts';
    tachoStatus.textContent = 'Estado: Reciclaje registrado correctamente';
    showToast('Reciclaje registrado correctamente +10 pts');
  });

  evidenceBtn.addEventListener('click', ()=>{
    photoInput.click();
  });

  photoInput.addEventListener('change', (e)=>{
    const file = e.target.files[0];
    if(file){
      evidenceMsg.textContent = 'Foto adjuntada: ' + file.name;
      showToast('Evidencia adjuntada');
    }
  });

  claimBtn.addEventListener('click', ()=>{
    if(points < 50){
      showToast('No tienes suficientes puntos para canjear');
      return;
    }
    // simple redeem flow
    points -= 50;
    pointsEl.textContent = points + ' pts';
    showToast('Canje realizado: Descuento Yape/Plin enviado');
  });

  function showToast(msg){
    const tpl = toastTpl.content.cloneNode(true);
    const node = tpl.querySelector('.toast');
    node.textContent = msg;
    document.body.appendChild(node);
    setTimeout(()=>node.remove(),3000);
  }
});
