// Google Apps Script 웹앱 URL (본인 URL로 변경)
const API_URL = "https://script.google.com/macros/s/AKfycbwNYZdBV7LIAsK6GgY_2LqgfStN-iHbYdigVX-Z47KxS2M0BfrbVGp58PddJzUKY3HJIA/exec";

async function fetchData() {
  const year = document.getElementById("year").value.trim();
  const month = document.getElementById("month").value.trim();
  const day = document.getElementById("day").value.trim();
  const status = document.getElementById("status");
  const table = document.getElementById("resultTable");

  // 상태 표시
  status.textContent = "검색 중...";
  table.innerHTML = "";

  try {
    const url = `${API_URL}?year=${encodeURIComponent(year)}&month=${encodeURIComponent(month)}&day=${encodeURIComponent(day)}`;
    const res = await fetch(url);
    const json = await res.json();

    if (!json.results || json.results.length === 0) {
      status.textContent = "검색 결과 없음";
      return;
    }

    status.textContent = `${json.results.length}건 검색됨`;

    // 헤더
    let headerRow = "<tr>";
    json.headers.forEach(h => {
      headerRow += `<th>${h}</th>`;
    });
    headerRow += "</tr>";
    table.innerHTML += headerRow;

    // 데이터
    json.results.forEach(row => {
      let tr = "<tr>";
      row.forEach(cell => {
        tr += `<td>${cell}</td>`;
      });
      tr += "</tr>";
      table.innerHTML += tr;
    });

  } catch (err) {
    console.error(err);
    status.textContent = "오류 발생. 콘솔을 확인하세요.";
  }
}
