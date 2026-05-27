function generateTable(){

  const op = document.getElementById("operator").value;

  const values = [
    [true,true],
    [true,false],
    [false,true],
    [false,false]
  ];

  let html = "";
  let explanation = "";

  html += "<table>";

  // NOT

  if(op === "not"){

    html += `
    <tr>
      <th>P</th>
      <th>¬P</th>
    </tr>
    `;

    values.forEach(v=>{

      let p = v[0];

      let result = !p;

      html += `
      <tr>
        <td class="${p ? 'true' : 'false'}">${p}</td>
        <td class="${result ? 'true' : 'false'}">${result}</td>
      </tr>
      `;
    });

    explanation = `
    <h3>Penjelasan Operator NOT</h3>

    <p>
      Operator NOT (¬) membalik nilai logika.
      Jika P bernilai TRUE maka hasil menjadi FALSE,
      dan sebaliknya.
    </p>
    `;
  }

  // OPERATOR LAIN

  else{

    html += `
    <tr>
      <th>P</th>
      <th>Q</th>
      <th>Hasil</th>
    </tr>
    `;

    values.forEach(v=>{

      let p = v[0];
      let q = v[1];

      let result;

      switch(op){

        case "and":

          result = p && q;

          explanation = `
          <h3>Penjelasan AND</h3>

          <p>
            Operator AND (∧) hanya menghasilkan TRUE
            jika kedua proposisi bernilai TRUE.
          </p>
          `;
        break;

        case "or":

          result = p || q;

          explanation = `
          <h3>Penjelasan OR</h3>

          <p>
            Operator OR (∨) menghasilkan TRUE
            jika salah satu proposisi TRUE.
          </p>
          `;
        break;

        case "imp":

          result = (!p || q);

          explanation = `
          <h3>Penjelasan Implikasi</h3>

          <p>
            Implikasi (→) hanya FALSE ketika
            P TRUE dan Q FALSE.
          </p>
          `;
        break;

        case "bi":

          result = (p === q);

          explanation = `
          <h3>Penjelasan Biimplikasi</h3>

          <p>
            Biimplikasi (↔) TRUE jika kedua
            proposisi memiliki nilai sama.
          </p>
          `;
        break;

        case "xor":

          result = (p !== q);

          explanation = `
          <h3>Penjelasan XOR</h3>

          <p>
            XOR menghasilkan TRUE jika
            hanya salah satu proposisi TRUE.
          </p>
          `;
        break;
      }

      html += `
      <tr>
        <td class="${p ? 'true' : 'false'}">${p}</td>
        <td class="${q ? 'true' : 'false'}">${q}</td>
        <td class="${result ? 'true' : 'false'}">${result}</td>
      </tr>
      `;
    });
  }

  html += "</table>";

  document.getElementById("tableContainer").innerHTML = html;

  document.getElementById("explanation").innerHTML = explanation;
}

function resetTable(){

  document.getElementById("tableContainer").innerHTML = "";

  document.getElementById("explanation").innerHTML = "";
}