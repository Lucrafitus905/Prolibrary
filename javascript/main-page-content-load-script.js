const navTag = document.getElementById("main-nav");
let navTagContent = ``;

const mainTag = document.getElementById("main-content");
let mainTagContent = ``;

const contentList = Object.values(data);

async function loadData() {
    const answer = await fetch("javascript/data.json")
    if (!answer.ok) throw new Error(`HTTP ${answer.status}`)

    const data = Object.entries(await answer.json());

    data.forEach((subject, index) => {
        console.log(subject)

        //Secção de cada tópico
        mainTagContent += `<section>`

        //Dados do Tópico 
        const subjectTitle = subject[0]
        const subjectEntries = subject[1].Entries
        const subjectImg = subject[1].Img
        const subjectContents = subject[1].Contents

        console.log(`${subjectTitle} Contents: `)
        console.log(subjectTitle)
        console.log(subjectEntries)
        console.log(subjectImg)
        console.log(subjectContents)
        
        //----------------------------------------------------------------//

        //Botão no nav para o Tópico
        navTagContent += `
            <div class="dropdown">
            <span id="content-btn" style="display: block"><a class="highlight">${subjectTitle}</a></span>
            <div class="dropdown-options">
            <a href="#${subjectTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}" id="content-btn">Ir até ${subjectTitle}</a>
            <a href="content.html?content=${subjectTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}" id="content-btn">Documentação</a>
        `
        
        // Cabeçalho do Tópico
        mainTagContent += `<h2 id="${subjectTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}"><a href="content.html?content=${subjectTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${subjectTitle}</a></h2><ul class="content-list">`
        
        //Botões do nav e assuntos do Tópico
        for (const [subTitle, subValue] of Object.entries(subjectContents)) {
            console.log(subTitle, subValue)
            navTagContent += `
            <a href="content.html?content=${subjectTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}#${subTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${subTitle}</a>
            `
            mainTagContent += `
            <li><a href="content.html?content=${subjectTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}#${subTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${subTitle}</a></li>
            `
        }
        // Fechamento do nav e do conteúdo do tópico principal
        navTagContent += `
            </div>
            </div>
            <span>
            </span>
        `
        mainTagContent += `</ul><ul class="subject-list">`

        //----------------------------------------------------------------//

        // Subtópicos
        for (const [entryTitle, entryValue] of Object.entries(subjectEntries)) {
            console.log(`${entryTitle} Contents: `)

            // Caminho do subtópico
            contentPath = `${subjectTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}/${entryTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`

            // Botão no nav para o Subtópico
            navTagContent += `
            <div class="dropdown">
            <span id="content-btn" style="display: block"><a>${entryTitle}</a></span>
            <div class="dropdown-options">
            <a href="#${entryTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}" id="content-btn">Ir até ${entryTitle}</a>
            <a href="content.html?content=${contentPath}" id="content-btn">Documentação</a>
            `

            // Cabeçalho do Subtópico
            mainTagContent += `
            <li id=${entryTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}><h3><a href="content.html?content=${contentPath}">${entryTitle}</a></h3></li><ul class="content-list">
            `

            // Assuntos do Subtópico
            for (const [contentTitle, contentValue] of Object.entries(entryValue.Contents)) {
                console.log(contentTitle, contentValue)
                // Adição dos botões no nav e na lista
                navTagContent += `
                <a href="content.html?content=${contentPath}#${contentTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${contentTitle}</a>
                `
                mainTagContent += `
                <li><a href="content.html?content=${contentPath}#${contentTitle.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${contentTitle}</a></li>
                `
            }
            // Fechamento dos subtópicos no nav e na lista
            navTagContent += `
            </div>
            </div>
            <span>
            </span>
            `
            mainTagContent += `</ul>`
        }
    // Adição do conteúdo a página
    mainTagContent += `</section>`
    mainTag.innerHTML = mainTagContent
    navTag.innerHTML = navTagContent
    
    // Sinal para ativar os eventListeners dos dropdowns apenas após o carregamento da página.
    const loadedSignal = new CustomEvent('dataLoaded', {detail: "Main page data as been loaded!"})
    document.dispatchEvent(loadedSignal)
    })
}

loadData()

// contentList.forEach((content, index) => {
//     const contentDetails = Object.values(content.content);
//     // navTag.content += `
//     // <a href="#${content.pageID.toLowerCase()}">${content.title}</a></span>
//     // `;
//     navTagContent += `
//     <div class="dropdown">
//     <span id="content-btn" style="display: block"><a>${content.title}</a></span>
//     <div class="dropdown-options">
//     <a href="#${content.pageID.toLowerCase()}" id="content-btn">Ir até ${content.title}</a>
//     <a href="content.html?content=${content.pageID.toLowerCase()}" id="content-btn">Documentação</a>`
    
//     contentDetails.forEach((insideContent, index) => {
//         navTagContent += `
//         <a href="content.html?content=${content.pageID}#${insideContent.title.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${insideContent.title}</a>
//         `
//     });

//     navTagContent += `
//     </div>
//     </div>
//     <span>
//     </span>
//     `;

//     mainTagContent += `
//     <section id="${content.pageID.toLowerCase()}">
//                 <h2><a href="content.html?content=${content.pageID}">${content.title}</a></h2>
//                 <ul>
//     `;
//     contentDetails.forEach((insideContent, index) => {
//         mainTagContent += `
//         <li><a href="content.html?content=${content.pageID}#${insideContent.title.toLowerCase().replaceAll(' ', '-').replaceAll('#', '-sharp').normalize("NFD").replace(/[\u0300-\u036f]/g, "")}">${insideContent.title}</a></li>
//         `
//     });
//     mainTagContent += `
//         </ul>
//             </section>
//     `
// });
// mainTag.innerHTML = mainTagContent;
// navTag.innerHTML = navTagContent;