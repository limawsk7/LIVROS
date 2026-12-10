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
  return (value || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

async function loadBookCover(book, coverWrap) {
  const title = normalizeText(book.title);
  const author = normalizeText(book.author);

  try {
    const googleQuery = encodeURIComponent("intitle:" + book.title + " inauthor:" + book.author);
    const googleResponse = await fetch("https://www.googleapis.com/books/v1/volumes?q=" + googleQuery + "&maxResults=10");
    if (googleResponse.ok) {
      const googleData = await googleResponse.json();
      const matches = (googleData.items || []).filter(item => {
        const info = item.volumeInfo || {};
        const foundTitle = normalizeText(info.title);
        const foundAuthors = normalizeText((info.authors || []).join(" "));
        return foundTitle.includes(title) || title.includes(foundTitle) ?
          (!foundAuthors || foundAuthors.includes(author.split(" ")[0])) : false;
      });
      const item = matches.find(entry => entry.volumeInfo && entry.volumeInfo.imageLinks);
      const links = item && item.volumeInfo.imageLinks;
      const googleImage = links && (links.thumbnail || links.smallThumbnail);
      if (googleImage) {
        setCoverImage(googleImage.replace("http://", "https://"), book, coverWrap);
        return;
      }
    }
  } catch (_) {}

  try {
    const openLibraryQuery = new URLSearchParams({ title: book.title, author: book.author, limit: "10" });
    const openLibraryResponse = await fetch("https://openlibrary.org/search.json?" + openLibraryQuery.toString());
    if (openLibraryResponse.ok) {
      const openLibraryData = await openLibraryResponse.json();
      const docs = openLibraryData.docs || [];
      const match = docs.find(doc => {
        const foundTitle = normalizeText(doc.title);
        const foundAuthor = normalizeText((doc.author_name || []).join(" "));
        return (foundTitle.includes(title) || title.includes(foundTitle)) && foundAuthor.includes(author.split(" ")[0]);
      });
      if (match && match.cover_i) {
        setCoverImage("https://covers.openlibrary.org/b/id/" + match.cover_i + "-L.jpg", book, coverWrap);
      }
    }
  } catch (_) {}
}

function setCoverImage(url, book, coverWrap) {
  const img = document.createElement("img");
  img.className = "cover";
  img.alt = "Capa de " + book.title;
  img.loading = "lazy";
  img.referrerPolicy = "no-referrer";
  img.src = url;
  img.onerror = () => img.remove();
  coverWrap.replaceChildren(img);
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
