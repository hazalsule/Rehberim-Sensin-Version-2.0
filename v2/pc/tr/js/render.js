// Bu kod yayına alırken atılmayacak!!!

let page = "";
 
document.addEventListener("DOMContentLoaded", (event) => {
    const template = document.querySelector("template[layout]");
    if(template) {
        applyLayout(template);
    }    
});

function applyLayout(template, ) {
    const layoutName = template.getAttribute("layout");
    const title = template.getAttribute("title");
    page = template.getAttribute("page");
    
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (xhr.readyState == 4 && xhr.status == 200) {
            document.title = title;
            const html = xhr.responseText
                .replace(/\#title\#/g, title)
                .replace('<!--RenderBody-->', template.innerHTML);
            applyPartial(html);
        }
    };
    xhr.open("GET", "/theme/" + layoutName + ".html", true);
    xhr.send();
}

function applyPartial(html) {
    const partialRegex = /<!--partial:(.+)-->/g;
    let match;
    let copyHtml = html;
    const callBackPartial = function() {
        if ((match = partialRegex.exec(html)) !== null) {
            const partialName = match[1];
            renderPartial(partialName, function(partialHtml) {            
                copyHtml = copyHtml.replace(new RegExp(escapeRegExp("<!--partial:" + partialName + "-->"), 'g'), partialHtml);
                copyHtml = copyHtml.replace(/src="\s*\/contents\/.*?"/g, 'src="https://picsum.photos/800/600.webp"').replace(/\[Kod-Sayfa-Gorsel\]/g, 'https://picsum.photos/800/600.webp');
                callBackPartial();
            });
        }
        else {
            copyHtml = copyHtml.replace(/src="\s*\/contents\/.*?"/g, 'src="https://picsum.photos/800/600.webp"').replace(/\[Kod-Sayfa-Gorsel\]/g, 'https://picsum.photos/800/600.webp');
            document.write(copyHtml);
            scriptRun(copyHtml);
        }
    }   
    callBackPartial();    
}

function renderPartial(partialName, callback) {
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (xhr.readyState == 4 && xhr.status == 200) {
            callback(xhr.responseText);
        }
    };
    xhr.open("GET", "/partial/" + partialName + ".html", true);
    xhr.send();
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // Özel karakterleri kaçır
}

function scriptRun(html) {  
    setTimeout(function() { eval('appInit();'); }, 1000);
 /*   var parser = new DOMParser();
    var doc = parser.parseFromString(html, 'text/html');

    var scriptTags = doc.querySelectorAll('script');

    scriptTags.forEach(function(scriptTag) {
        // Script etiketinin içeriğini veya src özelliğini alabilirsiniz
        var scriptContent = scriptTag.innerHTML;
        var scriptSrc = scriptTag.src;
        if (scriptContent) {
            eval(scriptContent);
        }
        if (scriptSrc) {
            var script = document.createElement('script');
            script.src = scriptSrc;
            document.head.appendChild(script);
        }
    });*/
    
}