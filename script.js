

  // Threadcraft form submit
  document.getElementById('threadForm').addEventListener('submit', function(e){
    e.preventDefault();
    const title = document.getElementById('threadTitle').value;
    const desc = document.getElementById('threadDesc').value;
    alert('Thread Created:\nTitle: ' + title + '\nDescription: ' + desc);
    this.reset();
  });

  // Pattern Table add row
  document.getElementById('patternForm').addEventListener('submit', function(e){
    e.preventDefault();
    const tableBody = document.getElementById('patternTable').querySelector('tbody');
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${document.getElementById('pattern').value}</td>
      <td>${document.getElementById('desc').value}</td>
      <td>${document.getElementById('example').value}</td>
    `;
    tableBody.appendChild(row);
    this.reset();
  });

  // GROW Method thread creation
  function createGrowThread(){
    const input = document.getElementById('growInput').value;
    document.getElementById('growOutput').textContent = 'Thread created: ' + input;
  }

