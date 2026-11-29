# How it works

Deep mode: what the site's JavaScript is made of and what its start page did while we watched.

## Its JavaScript

Analysed 6 script(s) from https://yuri-island.com/: 5 module(s), 1 endpoint(s), 0 route(s).

Evidence ev_4815feba0bdf14568a011c3bc5ace86f6bc937fefed9e96183edea9a1db0168b.

```json
{
  "api_operations": [],
  "app_kind": "unknown",
  "bundlers": [],
  "edges": [
    {
      "from": "event:yuri-island.com/app.js#$(account-button):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(account-button).onclick@28"
    },
    {
      "from": "event:yuri-island.com/app.js#$(auth-close):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(auth-close).onclick@28"
    },
    {
      "from": "event:yuri-island.com/app.js#$(auth-form):submit",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(auth-form).onsubmit@28"
    },
    {
      "from": "event:yuri-island.com/app.js#$(auth-switch):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(auth-switch).onclick@28"
    },
    {
      "from": "event:yuri-island.com/app.js#$(back-catalog):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(back-catalog).onclick@29"
    },
    {
      "from": "event:yuri-island.com/app.js#$(chapter-picker):change",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(chapter-picker).onchange@29"
    },
    {
      "from": "event:yuri-island.com/app.js#$(clear-filters):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(clear-filters).onclick@29"
    },
    {
      "from": "event:yuri-island.com/app.js#$(comment-form):submit",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(comment-form).onsubmit@23"
    },
    {
      "from": "event:yuri-island.com/app.js#$(comment-login):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#openAuth@26"
    },
    {
      "from": "event:yuri-island.com/app.js#$(contact-form):submit",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(contact-form).onsubmit@36"
    },
    {
      "from": "event:yuri-island.com/app.js#$(next):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(next).onclick@21"
    },
    {
      "from": "event:yuri-island.com/app.js#$(previous):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(previous).onclick@21"
    },
    {
      "from": "event:yuri-island.com/app.js#$(reader-exit):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(reader-exit).onclick@29"
    },
    {
      "from": "event:yuri-island.com/app.js#$(reader-mode):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(reader-mode).onclick@29"
    },
    {
      "from": "event:yuri-island.com/app.js#$(start-reading):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(start-reading).onclick@20"
    },
    {
      "from": "event:yuri-island.com/app.js#$(theme):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(theme).onclick@12"
    },
    {
      "from": "event:yuri-island.com/app.js#$(toggle-fav):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#$(toggle-fav).onclick@20"
    },
    {
      "from": "event:yuri-island.com/app.js#b:click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#b.onclick@20"
    },
    {
      "from": "event:yuri-island.com/app.js#card.querySelector(.card-title):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#card.querySelector(.card-title).onclick@19"
    },
    {
      "from": "event:yuri-island.com/app.js#card.querySelector(.heart):click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#card.querySelector(.heart).onclick@19"
    },
    {
      "from": "event:yuri-island.com/app.js#document:contextmenu",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#document.addEventListener(contextmenu)@5"
    },
    {
      "from": "event:yuri-island.com/app.js#document:dragstart",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#document.addEventListener(dragstart)@6"
    },
    {
      "from": "event:yuri-island.com/app.js#document:keydown",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#document.addEventListener(keydown)@29"
    },
    {
      "from": "event:yuri-island.com/app.js#img:error",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#img.onerror@21"
    },
    {
      "from": "event:yuri-island.com/app.js#window:scroll",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/app.js#updateScroll@24"
    },
    {
      "from": "event:yuri-island.com/community.js#theme:click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/community.js#theme.onclick@13"
    },
    {
      "from": "event:yuri-island.com/live-demo.js#navigator.serviceWorker:controllerchange",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/live-demo.js#navigator.serviceWorker.addEventListener(controllerchange)@9"
    },
    {
      "from": "event:yuri-island.com/navigation.js#document:click",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/navigation.js#document.addEventListener(click)@9"
    },
    {
      "from": "event:yuri-island.com/navigation.js#window:pageshow",
      "kind": "handled-by",
      "to": "fn:yuri-island.com/navigation.js#enter@6"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(account-button).onclick@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#api@7"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(account-button).onclick@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#openAuth@26"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(account-button).onclick@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderComments@22"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(account-button).onclick@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#toast@3"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(account-button).onclick@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#updateAccount@25"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(auth-close).onclick@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(auth-form).onsubmit@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(auth-form).onsubmit@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#api@7"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(auth-form).onsubmit@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderComments@22"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(auth-form).onsubmit@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#toast@3"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(auth-form).onsubmit@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#updateAccount@25"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(auth-switch).onclick@28",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#updateAuth@27"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(back-catalog).onclick@29",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderCatalog@19"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(back-catalog).onclick@29",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#show@14"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(chapter-picker).onchange@29",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#read@21"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(clear-filters).onclick@29",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(clear-filters).onclick@29",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderCatalog@19"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(comment-form).onsubmit@23",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(comment-form).onsubmit@23",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#api@7"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(comment-form).onsubmit@23",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderComments@22"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(comment-form).onsubmit@23",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#toast@3"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(contact-form).onsubmit@36",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(next).onclick@21",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#read@21"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(previous).onclick@21",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#read@21"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(reader-exit).onclick@29",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderDetail@20"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(start-reading).onclick@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#read@21"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(theme).onclick@12",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#theme@12"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(theme).onclick@12",
      "kind": "uses",
      "to": "storage:localStorage.setItem yuri-theme"
    },
    {
      "from": "fn:yuri-island.com/app.js#$(toggle-fav).onclick@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#toggleFavorite@17"
    },
    {
      "from": "fn:yuri-island.com/app.js#api@7",
      "kind": "requests",
      "to": "endpoint:/api/{path}"
    },
    {
      "from": "fn:yuri-island.com/app.js#b.onclick@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#api@7"
    },
    {
      "from": "fn:yuri-island.com/app.js#b.onclick@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#read@21"
    },
    {
      "from": "fn:yuri-island.com/app.js#b.onclick@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderCatalog@19"
    },
    {
      "from": "fn:yuri-island.com/app.js#b.onclick@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderComments@22"
    },
    {
      "from": "fn:yuri-island.com/app.js#b.onclick@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#show@14"
    },
    {
      "from": "fn:yuri-island.com/app.js#b.onclick@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#toast@3"
    },
    {
      "from": "fn:yuri-island.com/app.js#card.querySelector(.card-title).onclick@19",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderDetail@20"
    },
    {
      "from": "fn:yuri-island.com/app.js#card.querySelector(.heart).onclick@19",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#toggleFavorite@17"
    },
    {
      "from": "fn:yuri-island.com/app.js#change@14",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#document.addEventListener(keydown)@29",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#favoriteIds@15",
      "kind": "uses",
      "to": "storage:localStorage.getItem yuri-favorites"
    },
    {
      "from": "fn:yuri-island.com/app.js#loadCommunity@35",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#loadCommunity@35",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#api@7"
    },
    {
      "from": "fn:yuri-island.com/app.js#loadCommunity@35",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#recordVisit@34"
    },
    {
      "from": "fn:yuri-island.com/app.js#openAuth@26",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#openAuth@26",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#updateAuth@27"
    },
    {
      "from": "fn:yuri-island.com/app.js#progress@16",
      "kind": "uses",
      "to": "storage:localStorage.getItem yuri-progress"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "listens",
      "to": "event:yuri-island.com/app.js#$(next):click"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "listens",
      "to": "event:yuri-island.com/app.js#$(previous):click"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "listens",
      "to": "event:yuri-island.com/app.js#img:error"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#progress@16"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderComments@22"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#show@14"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#updateScroll@24"
    },
    {
      "from": "fn:yuri-island.com/app.js#read@21",
      "kind": "uses",
      "to": "storage:localStorage.setItem yuri-progress"
    },
    {
      "from": "fn:yuri-island.com/app.js#recordVisit@34",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#recordVisit@34",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#api@7"
    },
    {
      "from": "fn:yuri-island.com/app.js#recordVisit@34",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#visitorId@33"
    },
    {
      "from": "fn:yuri-island.com/app.js#refresh@18",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#api@7"
    },
    {
      "from": "fn:yuri-island.com/app.js#refresh@18",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderCatalog@19"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderCatalog@19",
      "kind": "listens",
      "to": "event:yuri-island.com/app.js#card.querySelector(.card-title):click"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderCatalog@19",
      "kind": "listens",
      "to": "event:yuri-island.com/app.js#card.querySelector(.cover-hit):click"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderCatalog@19",
      "kind": "listens",
      "to": "event:yuri-island.com/app.js#card.querySelector(.heart):click"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderCatalog@19",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderCatalog@19",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#esc@2"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderCatalog@19",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#favoriteIds@15"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderComments@22",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderComments@22",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#api@7"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderDetail@20",
      "kind": "listens",
      "to": "event:yuri-island.com/app.js#$(start-reading):click"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderDetail@20",
      "kind": "listens",
      "to": "event:yuri-island.com/app.js#$(toggle-fav):click"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderDetail@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderDetail@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#esc@2"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderDetail@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#favoriteIds@15"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderDetail@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#progress@16"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderDetail@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#recordVisit@34"
    },
    {
      "from": "fn:yuri-island.com/app.js#renderDetail@20",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#show@14"
    },
    {
      "from": "fn:yuri-island.com/app.js#show@14",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#show@14",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#change@14"
    },
    {
      "from": "fn:yuri-island.com/app.js#theme@12",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#theme@12",
      "kind": "uses",
      "to": "storage:localStorage.getItem yuri-theme"
    },
    {
      "from": "fn:yuri-island.com/app.js#toast@3",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#toggleFavorite@17",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#toggleFavorite@17",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#favoriteIds@15"
    },
    {
      "from": "fn:yuri-island.com/app.js#toggleFavorite@17",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderCatalog@19"
    },
    {
      "from": "fn:yuri-island.com/app.js#toggleFavorite@17",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#renderDetail@20"
    },
    {
      "from": "fn:yuri-island.com/app.js#toggleFavorite@17",
      "kind": "uses",
      "to": "storage:localStorage.setItem yuri-favorites"
    },
    {
      "from": "fn:yuri-island.com/app.js#updateAccount@25",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#updateAuth@27",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#updateScroll@24",
      "kind": "calls",
      "to": "fn:yuri-island.com/app.js#$@1"
    },
    {
      "from": "fn:yuri-island.com/app.js#visitorId@33",
      "kind": "uses",
      "to": "effect:crypto.randomUUID"
    },
    {
      "from": "fn:yuri-island.com/app.js#visitorId@33",
      "kind": "uses",
      "to": "storage:localStorage.getItem yi-visitor"
    },
    {
      "from": "fn:yuri-island.com/app.js#visitorId@33",
      "kind": "uses",
      "to": "storage:localStorage.setItem yi-visitor"
    },
    {
      "from": "fn:yuri-island.com/community.js#apply@13",
      "kind": "uses",
      "to": "storage:localStorage.getItem yuri-theme"
    },
    {
      "from": "fn:yuri-island.com/community.js#theme.onclick@13",
      "kind": "calls",
      "to": "fn:yuri-island.com/community.js#apply@13"
    },
    {
      "from": "fn:yuri-island.com/community.js#theme.onclick@13",
      "kind": "uses",
      "to": "storage:localStorage.setItem yuri-theme"
    },
    {
      "from": "fn:yuri-island.com/live-demo.js#fetch@12",
      "kind": "uses",
      "to": "storage:localStorage.getItem yuri-live-session"
    },
    {
      "from": "fn:yuri-island.com/live-demo.js#fetch@12",
      "kind": "uses",
      "to": "storage:localStorage.removeItem yuri-live-session"
    },
    {
      "from": "fn:yuri-island.com/live-demo.js#fetch@12",
      "kind": "uses",
      "to": "storage:localStorage.setItem yuri-live-session"
    },
    {
      "from": "fn:yuri
```

## Ten seconds of it

Watched https://yuri-island.com/ for 10000ms: 0 request outline(s), 7 console entr(y/ies).

Evidence ev_48e1b8c90f48fbfb0dac4cea4c7c302b0096edd7a4b8dd373ac4c15a7fd46d96.

```json
{
  "accessibility": null,
  "console": {
    "count": 7,
    "entries": [
      {
        "level": "error",
        "source": "network"
      },
      {
        "level": "error",
        "source": "network"
      },
      {
        "level": "error",
        "source": "network"
      },
      {
        "level": "error",
        "source": "network"
      },
      {
        "level": "error",
        "source": "network"
      },
      {
        "level": "error",
        "source": "network"
      },
      {
        "level": "error",
        "source": "network"
      }
    ],
    "has_text": false
  },
  "dom": {
    "attribute_names": [
      "alt",
      "aria-current",
      "aria-hidden",
      "aria-label",
      "aria-labelledby",
      "aria-live",
      "autocomplete",
      "charset",
      "class",
      "content",
      "crossorigin",
      "data-category",
      "data-cf-beacon",
      "data-entry",
      "data-page",
      "data-page-link",
      "data-theme",
      "defer",
      "disabled",
      "fetchpriority",
      "for",
      "height",
      "hidden",
      "href",
      "id",
      "integrity",
      "lang",
      "maxlength",
      "minlength",
      "name",
      "placeholder",
      "rel",
      "required",
      "role",
      "rows",
      "src",
      "style",
      "target",
      "title",
      "type",
      "value",
      "width"
    ],
    "elements_by_name": {
      "a": 21,
      "article": 19,
      "body": 1,
      "button": 35,
      "dialog": 1,
      "div": 50,
      "footer": 1,
      "form": 3,
      "h1": 1,
      "h2": 7,
      "h3": 7,
      "head": 1,
      "header": 1,
      "html": 1,
      "img": 10,
      "input": 7,
      "label": 9,
      "link": 4,
      "main": 3,
      "meta": 4,
      "nav": 1,
      "option": 7,
      "p": 23,
      "script": 6,
      "section": 6,
      "select": 3,
      "small": 8,
      "span": 48,
      "strong": 11,
      "textarea": 2,
      "title": 1
    },
    "text_nodes": 165,
    "total_nodes": 469,
    "truncated": false
  },
  "dropped_events": 0,
  "frame_origins": [
    "https://yuri-island.com"
  ],
  "network": {
    "request_count": 0,
    "requests": []
  },
  "origin": "https://yuri-island.com/",
  "resources": [
    {
      "mime_type": "application/json",
      "type": "Image",
      "url": "https://yuri-island.com/api/media/4b42ca40-600f-4692-a15d-bdfdcb418426"
    },
    {
      "mime_type": "text/css",
      "type": "Stylesheet",
      "url": "https://yuri-island.com/styles.css?v=20261001"
    },
    {
      "mime_type": "text/css",
      "type": "Stylesheet",
      "url": "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap"
    },
    {
      "mime_type": "image/png",
      "type": "Image",
      "url": "https://yuri-island.com/yuri-island-logo.png"
    },
    {
      "mime_type": "application/json",
      "type": "Image",
      "url": "https://yuri-island.com/api/media/d3582460-9be4-45a5-8352-bc82321ccf26"
    },
    {
      "mime_type": "text/javascript",
      "type": "Script",
      "url": "https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092"
    },
    {
      "mime_type": "application/json",
      "type": "Image",
      "url": "https://yuri-island.com/api/media/b247802f-c0dc-4e55-a43a-62d048cf6aca"
    },
    {
      "mime_type": "font/woff2",
      "type": "Font",
      "url": "https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K4.woff2"
    },
    {
      "mime_type": "font/woff2",
      "type": "Font",
      "url": "https://fonts.gstatic.com/s/playfairdisplay/v40/nuFiD-vYSZviVYUb_rj3ij__anPXDTzYgA.woff2"
    },
    {
      "mime_type": "application/json",
      "type": "Image",
      "url": "https://yuri-island.com/api/media/000810ef-8a5c-48f9-a5de-e2ff7981da8b"
    },
    {
      "mime_type": "text/javascript",
      "type": "Script",
      "url": "https://yuri-island.com/live-demo.js?v=20260929d"
    },
    {
      "mime_type": "application/json",
      "type": "Image",
      "url": "https://yuri-island.com/api/media/1d6cb86f-9f42-4649-b437-5930ab04720d"
    },
    {
      "mime_type": "text/javascript",
      "type": "Script",
      "url": "https://yuri-island.com/community.js?v=20261015b"
    },
    {
      "mime_type": "text/javascript",
      "type": "Script",
      "url": "https://yuri-island.com/recovery-links.js?v=20261002"
    },
    {
      "mime_type": "text/css",
      "type": "Stylesheet",
      "url": "https://yuri-island.com/community.css?v=20261015b"
    },
    {
      "mime_type": "application/json",
      "type": "Image",
      "url": "https://yuri-island.com/api/media/cf31187b-3e3e-4b6b-86b7-142fc3ef3ac8"
    },
    {
      "mime_type": "application/json",
      "type": "Image",
      "url": "https://yuri-island.com/api/media/e9d50285-3cd7-4bc7-b9f4-57d7f3836aea"
    },
    {
      "mime_type": "text/javascript",
      "type": "Script",
      "url": "https://yuri-island.com/navigation.js?v=20260929d"
    },
    {
      "mime_type": "text/javascript",
      "type": "Script",
      "url": "https://yuri-island.com/app.js?v=20261015b"
    }
  ],
  "scripts": [
    {
      "length": 1812,
      "source_map_url": null,
      "url": "https://yuri-island.com/navigation.js?v=20260929d"
    },
    {
      "length": 2978,
      "source_map_url": null,
      "url": "https://yuri-island.com/live-demo.js?v=20260929d"
    },
    {
      "length": 4051,
      "source_map_url": null,
      "url": "https://yuri-island.com/community.js?v=20261015b"
    },
    {
      "length": 31853,
      "source_map_url": null,
      "url": "https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092"
    },
    {
      "length": 17549,
      "source_map_url": null,
      "url": "https://yuri-island.com/app.js?v=20261015b"
    },
    {
      "length": 348,
      "source_map_url": null,
      "url": "https://yuri-island.com/recovery-links.js?v=20261002"
    }
  ],
  "scripts_truncated": false,
  "secret_redactions": 0,
  "storage_keys": null,
  "watch_ms": 10000,
  "websockets": {
    "connections": [],
    "frames": []
  }
}
```
