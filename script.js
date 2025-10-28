function loadXML() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "requirements.xml", true);
  xhr.onload = function () {
    if (this.status === 200) {
      const xmlDoc = this.responseXML;
      const items = xmlDoc.getElementsByTagName("requirement");
      let output = "";

      for (let i = 0; i < items.length; i++) {
        const title = items[i].getElementsByTagName("title")[0].textContent;
        const desc = items[i].getElementsByTagName("description")[0].textContent;
        const cgpa = items[i].getElementsByTagName("cgpa")[0].textContent;

        output += `
          <div class="req-item">
            <h3>${title}</h3>
            <p>${desc}</p>
            <p><strong>Minimum CGPA:</strong> ${cgpa}</p>
          </div>
        `;
      }
      document.getElementById("req-list").innerHTML = output;
    }
  };
  xhr.send();
}
