//list faq 
 const faqs = [
      {
        question: "Apa itu JavaScript?",
        answer: "JavaScript adalah bahasa pemrograman yang digunakan untuk membuat halaman web lebih interaktif dan dinamis."
      },
      {
        question: "Apa bedanya JavaScript dengan Java?",
        answer: "JavaScript berjalan di browser dan digunakan untuk front-end, sedangkan Java adalah bahasa pemrograman umum yang bisa berjalan di berbagai platform."
      },
      {
        question: "Apa itu DOM dalam JavaScript?",
        answer: "DOM (Document Object Model) adalah representasi struktur dokumen HTML yang bisa dimanipulasi dengan JavaScript."
      },
      {
        question: "Apa itu variabel dalam JavaScript?",
        answer: "Variabel adalah tempat untuk menyimpan data. Di JavaScript kita bisa menggunakan var, let, atau const."
      }
    ];


    const accordionContainer = document.getElementById("accordion");
    //create function  
    function generateAccordionItems(faqs){
        faqs.forEach( item => {
            const accordionItem = document.createElement("div");
            accordionItem.classList.add("accordion-item");

            //create element for header
            const header =  document.createElement("button");
            header.classList.add("accordion-header");
            header.textContent = item.question;

            //create element for content
            const content = document.createElement("div");
            content.classList.add("accordion-content");
            
            const contentText = document.createElement("p");
            contentText.textContent = item.answer;

            //insert element to content
            content.appendChild(contentText);
            accordionItem.appendChild(header);
            accordionItem.appendChild(content);
            accordionContainer.appendChild(accordionItem);

            //add accordion item to accordion container
        });
    }

    generateAccordionItems(faqs);


    //get element accordion header
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    //add event listener to accordion header
    accordionHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const accordionContent = header.nextElementSibling;
            header.classList.toggle("active");

            if(header.classList.contains("active")) {
               accordionContent.style.maxHeight = 
               accordionContent.scrollHeight + "px";
            } else {
               accordionContent.style.maxHeight = 0;
            }

            accordionHeaders.forEach(otherHeader => {
                if(otherHeader !== header  && otherHeader.classList.contains("active")) {
                    otherHeader.classList.remove("active");
                    otherHeader.nextElementSibling.style.maxHeight = 0;
                }
            });
        });
    });