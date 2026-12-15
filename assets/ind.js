"use strict";

let form, address, error, errorCode, mainPage;
const searchEngine = `https://duckduckgo.com/search?q=%s`;
let rhodium, connection;
  if(!localStorage.getItem('particleSpeed')){
    localStorage.setItem('particleSpeed', '30');
  }
document.addEventListener('DOMContentLoaded', () => {
    form = document.getElementById("sj-form");
    address = document.getElementById("sj-address");
    error = document.getElementById("sj-error");
    errorCode = document.getElementById("sj-error-code");
    mainPage = document.getElementById("app");

    if (form) {
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
loadrhodiumInner(address.value);
        });
    }
});

let _rhodiumPromise = null;
async function ensureRhodium() {
    if (rhodium) return rhodium;
    if (_rhodiumPromise) return _rhodiumPromise;
    _rhodiumPromise = (async () => {
        const registration = await registerSW();
        await navigator.serviceWorker.ready;
        if (!navigator.serviceWorker.controller) {
            await Promise.race([
                new Promise((resolve) => {
                    navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true });
                }),
                new Promise((resolve) => setTimeout(resolve, 3000)),
            ]);
        }
        const serviceworker = navigator.serviceWorker.controller ?? registration.active;
        if (!serviceworker) throw new Error("Service worker did not become active");
        const api = window.$rhodiumPXController;
        const { default: RHcurl } = await import("l/index.mjs");
        const wispUrl =
            (location.protocol === "https:" ? "wss" : "ws") +
            "://" +
            location.host +
            "/wisp/";
        const transport = new RHcurl({ wisp: wispUrl });
        rhodium = new api.Controller({
            serviceworker,
            transport,
            config: {
                rhodiumPXPath: "s/rhodiumPX.js",
                wasmPath: "s/rhodiumPX.wasm",
                injectPath: "sc/controller.inject.js",
            },
        });
        await rhodium.wait();
        return rhodium;
    })();
    try {
        return await _rhodiumPromise;
    } finally {
        _rhodiumPromise = null;
    }
}
async function loadrhodiumInner(url2){
                var url = search(url2, searchEngine);
            await loadrhodium(url, {
                tab: 'true'
            });
}
async function launchGeforcerhodium(url2){
                    var url = search(url2, searchEngine);
            await loadrhodium(url, {noverlay: true, lockFullScreen: true});
}
async function loadrhodium(url, options = {}) {
    try {
        await ensureRhodium();
    } catch (err) {
        if (error) error.textContent = "Failed to register service worker.";
        if (errorCode) errorCode.textContent = err.toString();
        throw err;
    }

    if (mainPage) {
    }
    if(options.forceGame){
            frame(url, {
                sj: true
            });
    }
    else if (!options.omni) {
        var eeenoauhnnoeuafba = document.getElementById("sj-frame");
        if (eeenoauhnnoeuafba) {
            eeenoauhnnoeuafba.remove();
        }

        
        if (options.noverlay === true || localStorage.getItem('tabs') === "true") {
            console.log('noverlay');
            const frame = rhodium.createFrame();
            frame.element.id = "sj-frame-temp-hide";
            document.body.appendChild(frame.element);
            frame.go(url);
            if(localStorage.getItem('claok2') === "true"){
              if(options.lockFullScreen){
                cloak('', frame.element, {lockFullScreen: true});
              }
              else{
              cloak('', frame.element);
              }
            }else{
            window.open(document.getElementById('sj-frame-temp-hide').src);
            setTimeout(function() {
                document.getElementById('sj-frame-temp-hide').remove();
            }, 100);
            }
            if (form) {
                form.value = "";
                mainPage.style.display = "block";
            }
        } 
    
        else if (!options.tab) {
            frame(url, {
                sj: true
            });
        } 
        else if (options.nope) {
            frame(url, {
                sj: true,
                tab: true,
                nope: true
            });
            console.log('nope');
        } 
        else {
            frame(url, {
                sj: true,
                tab: true
            });
        }
    } else {
        document.getElementById('sj-frame').go(url);
    }
}

window.goApp = async function(query) {
    const url = search(query || address?.value || "", searchEngine);
    await loadrhodium(url);
};

function search(query, engine) {
    if (!query) return engine.replace("%s", "");

    if (/^(https?:\/\/|\/\/)/i.test(query)) {
        return query.startsWith("//") ? "https:" + query : query;
    }

    if (/^[\w-]+(\.[\w-]+)+/.test(query) && !query.includes(" ")) {
        return "https://" + query;
    }

    return engine.replace("%s", encodeURIComponent(query));
}
