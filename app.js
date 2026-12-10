const books = [
  { title:"Tudo que eu sei sobre o amor", author:"Dolly Alderton", query:"Tudo que eu sei sobre o amor Dolly Alderton" , url:"https://drive.google.com/file/d/1B4LWGLJAck6geONgQtw6cvrjFPziekoU/view", action:"LER LIVRO" },
  { title:"Suicidas", author:"Raphael Montes", query:"Suicidas Raphael Montes", url:"https://bdebooks.com/ptdl/v1/GRDOUcttcKulOQ8jD7v1ne-9DaTz4kKYHtwnN48Yo2vIobmZ3vKvD6cxfyGtPbVZJfHWG1uwKdVCkC-_a_fO5ik6e3NnkssNOo1EIM7sOzb7MU3iaHxt9qDiyy8X5NzN8FDBGsjFd2vssiS8T2KDQYNMoApRAXf3EHFbSQ6u4fvt8lGDeacsEhmgt3CO9wxUjse_AlOiePLFXqL4WWMZ7-VuzcxdkYzFzijtFGiIriWSZqrzYIJmptrbxnCe2Ii90ZEfRhPi16zR8PPLSnmfQ9FNSEzUhLGaRpUvhjmM9nxJA9jwFGfsUhvgIfP42HAD53bmOPsk5wZpNnCsLaz7BKbPNUs0WfI6C-i1TT_IhRPUWpPnAdlIQnvNcfL2kPL2CAm9TGA4Sh8aQqvsJs8hornL1EKCzyZivp83pAhBKmeBxvC0P1GF-fl9OVzzOczeNPTE8n6eEyezLrbEJb4kNtqFXsi_ow.pdf#download", action:"LER LIVRO" },
  { title:"Dias perfeitos", author:"Raphael Montes", query:"Dias perfeitos Raphael Montes", url:"https://bdebooks.com/ptdl/v1/3gV6C555wCwIwVFejNIDZgO-fpiv1Y2DX4RSyPY_jQE4-i0Vu6W2Zy0bfwxvgbhxNdTrrA9C8HlRcOLtFZZs6ztIM8sAGKuV-54LMvmQy8B8LBuhFeTioMEwjOFa-ud9g-HbCxHe9SQb43a0eFhTsrINbr8DnFqo6oHlK8Le2XimQZJdmvjnXug_JQ5I3yJjiv-mc14iewMXJrRIf_ct99rYcM6adAzZJ1FROHy_dTKLqya0Kxt34SgFLf4G4WDpT1bqlUwahIH2sEuCCLnt0L3m2coaBzs-jCbqj2dFB2-ZdQ5Lyv4nQTog6cB87VFKMJIz874YcMVhLoYp4fCzdqKTz4c8O5QDn0YrBpKaX28a9nUkNPRT4wMP616Fzx3g3uiPFBQuDFL0B7JeWY_xCF1akzLSbFRa3jnb9BiY6_2cl669JDsOA4peqoLJTBeHMqG_Ko7mVt5dBTNnElYzd8n9wE0Px_KKfXUsL0MZYoho3V5jHA.pdf#download", action:"LER LIVRO" },
  { title:"Uma família feliz", author:"Raphael Montes", query:"Uma família feliz Raphael Montes", url:"https://doceru.com/doc/nc08xvc8", action:"LER LIVRO" },
  { title:"Pedra, papel e tesoura", author:"Alice Feeney", query:"Pedra papel e tesoura Alice Feeney", url:"https://cdn.bookey.app/files/pdf/book/pt/pedra-papel-tesoura.pdf", action:"LER LIVRO" },
  { title:"Com amor, mamãe", author:"Iliana Xander", query:"Love Mom Iliana Xander book cover", url:"/pdfs/_OceanofPDF.com_Com_amor_mamae_Portuguese_Edition_-_Iliana_xander.pdf", action:"LER LIVRO" },
  { title:"Imprópria", author:"Rebeca Deber", query:"Imprópria Rebeca Deber", url:"https://s187.convertio.me/p/Hh3zANCrgwXAr3Zr9XmWbQ/4ef330b438013e7b5a0c4335ef615a04/Impro%CC%81pria-_Rebeca-Deber_-_z-library.sk_-1lib.sk_-z-lib.sk_.pdf", action:"LER LIVRO" },
  { title:"Manual de assassinato para boas garotas", author:"Holly Jackson", query:"A Good Girl's Guide to Murder Holly Jackson Portuguese cover", url:"/pdfs/Manual%20de%20Assassinato%20Para%20Boas%20Garotas%20-%20Holly%20Jackson.pdf", action:"LER LIVRO" },
  { title:"Mentirosos", author:"E. Lockhart", query:"Mentirosos E Lockhart livro", url:"https://bdebooks.com/ptdl/v1/3KzyB9OB7WmXmysNv0VfgMJbnhIylQCQhBjnEaV3QsltD-o_JS8erzZvJdA1WdkfCeWCCosfK_WfOwS8gpC6na023_2lldkVmq1LzBtzJi2efkHyYFx9e8475XzwbgSpDdO4AZCXh4N9P8K4eVJLzIEUUHPNLvJP0Ny3SHQGkCBGtuiT2VZxuUZvXUxdNum-aE1alRvhqAHuOPfLbJXvkvLc_lmjMbpTfN4ev3f7p_gi3vRkB8Ur8xfbirvuWalW34yHU6ieFCRRx0xyfALWBJwZB0kczh2mUkLQqIZxPOqPHDYTU0l6ZBlUPfviV0Wkt-jQJFDjrj8O6sPZ1GjDjBX6z7vg6TpU6XhUMJ_zGulDGQwp1cK41aOXbxJJjEEL9GLrymr8bBkj-mZOha3UD2GActtBBiXGXtlH5inLfURU2H7DHECCxyybef3R8DdTU4vdkSCpNZGeELLKeS4oM-XEGq0.pdf#download", action:"LER LIVRO" },
  { title:"Querida Debbie", author:"Freida McFadden", query:"Querida Debbie Freida McFadden capa livro", url:"https://s188.convertio.me/p/8c2CupEkWensj3xU6dQryQ/4ef330b438013e7b5a0c4335ef615a04/Querida-Debbie-Freida-McFadden-2.pdf", action:"LER LIVRO" },
  { title:"A inquilina", author:"Freida McFadden", query:"A inquilina Freida McFadden capa livro", url:"https://fliphtml5.com/turoi/xuah/975782033-A-inquilina-Freida-McFadden-pdf-completo/", action:"LER LIVRO" }
];

const grid = document.getElementById("book-grid");
const search = document.getElementById("book-search");
const empty = document.getElementById("empty-state");
const count = document.getElementById("book-count");

function fallbackCover(book) {
  const el = document.createElement("div");
  el.className = "cover-fallback";
  const ornament = document.createElement("span");
  ornament.className = "ornament";
  ornament.textContent = "✿";
  const title = document.createElement("strong");
  title.textContent = book.title;
  const author = document.createElement("small");
  author.textContent = book.author;
  el.append(ornament,title,author);
  return el;
}

function normalizeText(value) {
  return (value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

async function loadBookCover(book, coverWrap) {
  const wantedTitle = normalizeText(book.title);
  const wantedAuthor = normalizeText(book.author);
  const firstAuthor = wantedAuthor.split(" ")[0];

  function titleMatches(foundTitle) {
    const a = wantedTitle.split(" ").filter(word => word.length > 2);
    const b = normalizeText(foundTitle).split(" ");
    const overlap = a.filter(word => b.includes(word)).length;
    return overlap >= Math.min(2, a.length) || normalizeText(foundTitle).includes(wantedTitle);
  }

  function authorMatches(authors) {
    const found = normalizeText((authors || []).join(" "));
    return !found || found.includes(firstAuthor);
  }

  function showWhenLoaded(url) {
    return new Promise(resolve => {
      const img = document.createElement("img");
      img.className = "cover";
      img.alt = "Capa de " + book.title;
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.onload = () => {
        coverWrap.replaceChildren(img);
        resolve(true);
      };
      img.onerror = () => resolve(false);
      img.src = url;
    });
  }

  const googleQueries = [
    book.title + " " + book.author,
    book.title,
    book.title.split(":")[0] + " " + book.author
  ];

  for (const query of googleQueries) {
    try {
      const params = new URLSearchParams({ q: query, maxResults: "20", printType: "books" });
      const response = await fetch("https://www.googleapis.com/books/v1/volumes?" + params.toString());
      if (!response.ok) continue;
      const data = await response.json();
      const items = (data.items || []).filter(item => item.volumeInfo && item.volumeInfo.imageLinks);
      items.sort((a, b) => {
        const ai = a.volumeInfo || {};
        const bi = b.volumeInfo || {};
        const score = info => (titleMatches(info.title) ? 4 : 0) + (authorMatches(info.authors) ? 3 : 0) + (info.language === "pt" ? 2 : 0);
        return score(bi) - score(ai);
      });
      for (const item of items) {
        const links = item.volumeInfo.imageLinks || {};
        const image = links.large || links.medium || links.small || links.thumbnail || links.smallThumbnail;
        if (image && await showWhenLoaded(image.replace(/^http:/, "https:"))) return;
      }
    } catch (_) {}
  }

  try {
    const params = new URLSearchParams({ title: book.title, author: book.author, limit: "20" });
    const response = await fetch("https://openlibrary.org/search.json?" + params.toString());
    if (response.ok) {
      const data = await response.json();
      const docs = (data.docs || []).filter(doc => doc.cover_i);
      docs.sort((a, b) => {
        const score = doc => (titleMatches(doc.title) ? 2 : 0) + (authorMatches(doc.author_name) ? 2 : 0);
        return score(b) - score(a);
      });
      for (const doc of docs) {
        if (await showWhenLoaded("https://covers.openlibrary.org/b/id/" + doc.cover_i + "-L.jpg")) return;
      }
    }
  } catch (_) {}
}
function render(list) {
  grid.replaceChildren();
  count.innerHTML = list.length + (list.length === 1 ? " livro " : " livros ") + "<span>♡</span>";
  empty.hidden = list.length !== 0;
  list.forEach((book, index) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.style.animationDelay = Math.min(index * 45, 350) + "ms";
    const coverWrap = document.createElement("div");
    coverWrap.className = "cover-wrap";
    coverWrap.append(fallbackCover(book));
    card.append(coverWrap);

    const info = document.createElement("div");
    info.className = "book-info";
    const title = document.createElement("h3");
    title.className = "book-title";
    title.textContent = book.title;
    const author = document.createElement("p");
    author.className = "book-author";
    author.textContent = book.author;
    info.append(title, author);

    if (book.url) {
      const link = document.createElement("a");
      link.className = "book-action";
      link.href = book.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.innerHTML = book.action + " <span>↗</span>";
      info.append(link);
    } else {
      const button = document.createElement("span");
      button.className = "book-action disabled";
      button.textContent = book.action;
      info.append(button);
    }
    card.append(info);
    grid.append(card);

    loadBookCover(book, coverWrap);

  });
}

render(books);
search.addEventListener("input", () => {
  const term = search.value.trim().toLocaleLowerCase("pt-BR");
  render(books.filter(book => (book.title + " " + book.author).toLocaleLowerCase("pt-BR").includes(term)));
});
