const inventors = {
    dennis: {
        name: "Dennis Ritchie",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/23/Dennis_Ritchie_2011.jpg",
        info: "Inventor of the C programming language and co-creator of Unix. His work shaped the foundation of modern operating systems."
    },
    bjarne: {
        name: "Bjarne Stroustrup",
        img: "https://www.cs.columbia.edu/wp-content/uploads/2017/09/stroustrup-155x207.jpg",
        info: "Creator of C++. Introduced object-oriented programming to C and changed system-level development."
    },
    james: {
        name: "James Gosling",
        img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/James_Gosling_2008.jpg",
        info: "Inventor of Java. Introduced the revolutionary WORA concept — Write Once, Run Anywhere."
    },
    guido: {
        name: "Guido van Rossum",
        img: "https://upload.wikimedia.org/wikipedia/commons/6/66/Guido_van_Rossum_OSCON_2006.jpg",
        info: "Creator of Python. Popular for its readability, simplicity, and use in AI and data science."
    },
    brendan: {
        name: "Brendan Eich",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Brendan_Eich_Mozilla_Foundation_official_photo.jpg",
        info: "Inventor of JavaScript. Created the language in just 10 days and shaped modern web development."
    },
    anders: {
        name: "Anders Hejlsberg",
        img: "https://upload.wikimedia.org/wikipedia/commons/0/02/Anders_Hejlsberg.jpg",
        info: "Creator of C# and TypeScript. Major contributor to Microsoft development technologies."
    },
    tim: {
        name: "Tim Berners-Lee",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/49/Tim_Berners-Lee_April_2009.jpg",
        info: "Inventor of HTML and the World Wide Web. Made the internet accessible globally."
    },
    larry: {
        name: "Larry Wall",
        img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Larry_Wall_YAPC_2007.jpg",
        info: "Creator of Perl. Strong in text processing and played a major role in early CGI scripts."
    },
    yukihiro: {
        name: "Yukihiro Matsumoto",
        img: "https://upload.wikimedia.org/wikipedia/commons/7/76/Yukihiro_Matsumoto.JPG",
        info: "Created Ruby. His goal: Make programming enjoyable for developers."
    },
    grace: {
        name: "Grace Hopper",
        img: "https://upload.wikimedia.org/wikipedia/commons/3/37/Grace_Hopper.jpg",
        info: "Inventor of COBOL and pioneer of early compilers. One of the most influential women in computer science."
    }
};

function showInventor() {
    const value = document.getElementById("inventorDropdown").value;

    if (!value) {
        document.getElementById("layoutContainer").style.display = "none";
        return;
    }

    const data = inventors[value];

    document.getElementById("inventorImg").src = data.img;
    document.getElementById("inventorName").innerText = data.name;
    document.getElementById("inventorInfo").innerText = data.info;

    document.getElementById("layoutContainer").style.display = "flex";
}
