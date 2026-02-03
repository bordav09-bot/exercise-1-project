var div = document.getElementById("aElement");
var aEl = document.createElement("a");
aEl.setAttribute("href", "http://www.google.com");
aEl.innerHTML = "GOOGLE";
div.appendChild(aEl);
////Targil 1

//Targil2
var div2 = document.getElementById("aElement");
var img = document.createElement("img");
img.setAttribute("src", "NewFolder1/dunkin.donuts.jpg");
img.setAttribute("width", "250");
img.setAttribute("height", "175");
div2.appendChild(img);
////targil 3
var div3 = document.getElementById("aElement");
var table = document.createElement("table");
div3.appendChild(table);
var tr = document.createElement("tr");
table.appendChild(tr);
var td1 = document.createElement("td");
var td2 = document.createElement("td");
tr.appendChild(td1);
tr.appendChild(td2);
var google = document.createElement("a");
google.setAttribute("href", "http://www.google.com");
table.setAttribute("border", "2");
td1.appendChild(google);
google.innerHTML = "link to google";
var photo = document.createElement("img");
photo.setAttribute("src", "NewFolder1/1.jpg");
td2.append(photo);
//targil 4
var table2 = document.createElement("table");
table2.setAttribute("border", "2");
div.appendChild(table2);
for (var i = 1; i <= 5; i++)
{
    var tr2 = document.createElement("tr");
    table2.append(tr2);
    var tdPhotos = document.createElement("td");
    var tdlinks = document.createElement("img");
    tdlinks.setAttribute("src", "NewFolder1/" + i + ".jpg");
    tdlinks.setAttribute("height", 100);
    tdlinks.setAttribute("width", 100);
    tdPhotos.append(tdlinks);
    tr2.appendChild(tdPhotos);
}
//targil 5
var table2 = document.createElement("table");
table2.setAttribute("border", "2");
div.appendChild(table2);
for (var i = 1; i <= 5; i++)
{
    var tr2 = document.createElement("tr");
    table2.append(tr2);
    var tdPhotos = document.createElement("td");
    var tdlinks = document.createElement("td");
    var links = document.createElement("a");
    links.setAttribute("href", "HtmlPage"+i+".html")
    links.innerHTML = "לינק לדף מספר" + i;
    tdlinks.appendChild(links);
    var tdimg = document.createElement("img");
    tdimg.setAttribute("src", "NewFolder1/" + i + ".jpg");
    tdimg.setAttribute("height", 100);
    tdimg.setAttribute("width", 100);
    tdPhotos.append(tdimg);
    tr2.appendChild(tdPhotos);
    tr2.appendChild(tdlinks);
}
//targil 6
var table2 = document.createElement("table");
table2.setAttribute("border", "2");
div.appendChild(table2)
for (var i = 1; i <= 5; i++) {
    var tr2 = document.createElement("tr");
    table2.appendChild(tr2);
    var tdPhotos = document.createElement("td");
    var tdlinks = document.createElement("td");
    var links = document.createElement("a");
    links.setAttribute("href", "HtmlPage" + i + ".html")
    links.innerHTML = "לינק לדף מספר" + i;
    tdlinks.appendChild(links);
    var tdimg = document.createElement("img");
    tdimg.setAttribute("src", "NewFolder1/" + i + ".jpg");
    tdimg.setAttribute("height", 100);
    tdimg.setAttribute("width", 100);
    tdPhotos.append(tdimg);
    tr2.appendChild(tdPhotos);
    tr2.appendChild(tdlinks);
    if (i % 2 == 0) {
        tr2.classList.add("even");

    }
}
//targil 7
var input = prompt("Enter numbers of rows you want in the table");
var rows = Number(input);
var table2 = document.createElement("table");
table2.setAttribute("border", "2");
div.appendChild(table2);
for (var i = 1; i <= rows; i++) {
    var tr2 = document.createElement("tr");
    table2.appendChild(tr2);
    var tdPhotos = document.createElement("td");
    var tdlinks = document.createElement("td");
    var links = document.createElement("a");
    links.setAttribute("href", "HtmlPage" + i + ".html")
    links.innerHTML = "לינק לדף מספר" + i;
    tdlinks.appendChild(links);
    var tdimg = document.createElement("img");
    tdimg.setAttribute("src", "NewFolder1/" + i + ".jpg");
    tdimg.setAttribute("height", 100);
    tdimg.setAttribute("width", 100);
    tdPhotos.append(tdimg);
    tr2.appendChild(tdPhotos);
    tr2.appendChild(tdlinks);
    if (i % 2 == 0) {
        tr2.classList.add("even");

    }
}