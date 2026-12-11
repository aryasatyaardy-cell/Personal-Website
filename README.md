# Personal Website
The design principle behind this is that I want to make an easily expandable website. Instead of having to build a new web page from scratch, users can just copy and paste a HTML project section to change the image, title, and description.

For my website, it's focused on documenting my engineering journey from initial design to manufacturing while showcasing the process put into it

## Features
- **Expandable Project Sections**

Add new projects by copying existing HTML and simply modify their conten.

- **Project Documentation**

Dedicated pages for documenting individual projects, including design requirements and development processes.

- **3D Model Integration**

I embed Sketchfab models to showcase CAD designs directly on the website, you can upload your own 3D model to sketchfab and paste the iframe link to the iframe link in your site

You can follow this tutuorial
>- [Uploading 3D models to sketchfab](https://youtu.be/VWjYbb8t7Iw?si=B6ACS7hz_SMFcNeg)
>- [Iframe](https://youtu.be/vFE5qgkJ1jQ?si=9EEnms2we1iDFG3n)

- **Personal Profile**

An About Me page containing personal information and your background

- **Custom Styling**

A centralized CSS stylesheet for managing the website's appearance easily (you probably don't need to edit this tho)

- **External Resources**

Links to project documents, social media, and other platforms with hyperlinks!

Just follow this format:
`<a href="www.yourlink.com">What you want the web to display</a>`

## Project Structure
```
Personal-Web-Old/
│
├── Assets/
│   ├── Project1.png
│   ├── Project2.png
│   └── Project3.png
│
├── Main.css
│
├── index.html
├── about.html
│
├── Project1.html
├── Project2.html
│
└── README.md
```


## Adding Your Project!
This is what I'm talking about, so the main project that you can copy paste is located in index.html , for this example, I'm using line 41-67 (unintended pun)

```
41  <div class="Project3">
42      <div class="Project3Heading">
43          <h1>Project #001</h1>
44      </div>
45
46      <div class="Project3Body">
47
48          <div class="img">
49              <img src="Assets/Project1.png" alt="Pewter Casting Project">
50          </div>
51
52          <div class="Text">
53              <h1>Pewter Casting Project</h1>
54              <h2>For this project, I created a pewter casting of a necklace.</h2>
55              <h2>I designed the necklace using CAD software
56                  and then created a mold for the casting process. The final product was a beautiful and unique piece
57                  of jewelry that I was proud to create.</h2>
58              <h2>This is my first engineering project where I applied my knowledge of materials and manufacturing
59                  processes with computer aided design process</h2>
60              <div class="MoreButton">
61                  <a href="Project1.html">Learn More</a>
62              </div>
63
64          </div>
65
66      </div>
67  </div>
```

What line 41 - 67 looks like
<img width="1623" height="653" alt="image" src="https://github.com/user-attachments/assets/ff4cff21-a138-420f-b644-cbb382016654" />


**Project Layout**

So there are two layout that I've made for you guys to use, first is ```<div class="Project3">``` that put the project image on the left and project description on the right. On the other hand, ```<div class="Project2">``` is the opposite arrangement

**Project Number**

In line 43 `<h1>Project #001</h1>` in `<div class="Project3Heading">`, you can change the project number

**Project Image**

In line 49 `<div class="img">`, you can change the pic by editing `<img src="Assets/Project1.png" alt="Pewter Casting Project">` and changing the `Assets/Project1.png` to your own image, make sure you have the actual picture located in your local folder first

**Project Title**

In line 53 `<div class="Text">`, you can change the title to your own title by replacing the text in between the `<h1> </h1>` of `<h1>Pewter Casting Project</h1>`

**Project Description**

Troughout line 54 - 59 `<div class="Text">`, you can add descriptions similiar with changing the title, by changing the text in between `<h2> </h2>`. If you want to add new line, just add new `<h2> </h2>` bellow your previous one

**Hyperlinks**
Of course this section is just a summary, you can direct users to hyperlink outside this web by editing line 61 `<a href="Project1.html">Learn More</a>`, change the `Project1.html` to your own link, and change the text between `<a> </a>` to change what the button says on the website

> **To summarize**
> 1. Open index.html.
> 2. Find an existing project section.
> 3. Copy the entire project container.
> 4. Paste it below the existing projects.
> 5. Change the project number, title, description, image, and link.
> 6. Add the corresponding image to the Assets/ folder.

Note: You can always make a new website for individual project like what I did with `Project1.html` and `Project2.html` but you can just add your complete project info as a pdf file into your google drive, set it to public, and copy the share link and put that in the hyperlink section

## About Me
In about.html in this particular code

```
48  <div class="Text">
49      <h1>About Me</h1>
50      <h2>I’m Asta (also known as Arya), a 16 years old student and aspiring engineer interested in turning
51          ideas into practical technology.</h2>
52      <h2>My interests span engineering design, robotics, embedded systems, and marine technology. I enjoy
53          working across both hardware and software—from designing mechanical systems and building prototypes
54          to programming microcontrollers and developing the systems that connect everything together.</h2>
55      <h2>Many of my projects start as questions: Could this be built differently? Could it be more efficient?
56          Could technology make this problem easier to solve? I use experimentation, iteration, and
57          problem-solving to turn those questions into working prototypes.</h2>
58      <h2>My current work includes projects involving IoT, robotics, sensors, embedded systems, and mechanical
59          design. One of my main projects is Shadow Hunter, a quadruped robot designed to collect
60          environmental data in disaster-affected areas while minimizing the need to expose human responders
61          to potential hazards.</h2>
62      <h2>I’m particularly interested in engineering that has a real-world purpose, especially technology that
63          can contribute to disaster response, sustainable development, and the exploration of Indonesia’s
64          marine environment.</h2>
65      <h2>This website documents the projects I’ve built, the problems behind them, and what I’ve learned
66          along the way.</h2>
```

You can change the description just like the one I told you before, `<h1> for heading <h2>` for descriptions, add more `<h2>` to start a new line, same thing goes for changing the picture

## Other FYIs
This website uses a few external services:
1. Google Fonts – Loads the Space Mono typeface.
2. Sketchfab – Displays interactive 3D models through embedded iframes.
3. Google Drive – Hosts some external project documentation.

and obviously you need an internet connection for these external resources to load

## Author
Asta (2026)

GitHub: @aryasatyaardy-cell

Instagram: @asta_does_stuff

Built and maintained by Asta.
