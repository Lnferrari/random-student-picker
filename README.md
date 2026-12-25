<h1 align='center'>Random Student Picker</h1>
</br>
<p>
  Random student selector built in an 8bit design with the objective of being the random students selector of our course.
  It also has the functionality of adding and deleting students from the list in order to be used by anyone.
</p>
</br>



<!-- TABLE OF CONTENTS -->
<details open="open">
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgements">Acknowledgements</a></li>
  </ol>
</details>



<!-- ABOUT THE PROJECT -->
## About The Project


![Random picker screnshot][main screenshot]

### Built With

React, TypeScript and Vite.

<a href="/">
  <img style="margin: auto;" src="https://raw.githubusercontent.com/sachinverma53121/sachinverma53121/master/icons/html5.png" alt=html5 width="50" height="50"/>
</a>
<a href="/">
  <img style="margin: auto;" src="https://raw.githubusercontent.com/sachinverma53121/sachinverma53121/master/icons/css3.png" alt=css3 width="50" height="50"/>
</a>
<a href="https://www.javascript.com/">
  <img style="margin: auto;" src="https://raw.githubusercontent.com/sachinverma53121/sachinverma53121/master/icons/js.png" alt=javascript width="50" height="50"/>
</a>



<!-- GETTING STARTED -->
## Getting Started

To get a local copy up and running follow these simple steps.


### Prerequisites

Node.js 22.18 or later.

### Installation

```sh
git clone git@github.com:Lnferrari/random-student-picker.git
cd random-student-picker
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm test` | Runs the unit tests |
| `npm run build` | Checks the types and builds into `dist/` |

### Deployment

Every push to `main` is built and published by GitHub Actions. This needs **Settings > Pages > Source** set to **GitHub Actions**.



<!-- USAGE EXAMPLES -->
## Usage

<p>
  The list starts empty: open EDIT LIST to add or remove names at any time. Names that have already been selected are shown in gray.

  Clicking PICK ONE selects one of the names, which is displayed after 2.5 seconds and won't be selected again until you press RESET. RESET makes everyone available again and keeps the list.

  The list is saved in your browser only, and is forgotten after 48 hours without use.
</p>

</br>

![Random-picker.gif][rp-1.gif]  ![Random-picker.gif][rp-2.gif]



<!-- ROADMAP -->
## Roadmap

See the [open issues][issues] for a list of proposed features (and known issues).



<!-- CONTRIBUTING -->
## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request



<!-- ACKNOWLEDGEMENTS -->
## Acknowledgements
* [React Router DOM](https://reactrouter.com/)
* [axios](https://axios-http.com/)
* [React Tooltip](https://wwayne.github.io/react-tooltip/)
* [React Icons](https://react-icons.github.io/react-icons/)
* [Momentjs](https://momentjs.com/)
* [GitHub Pages](https://pages.github.com)



<!-- CONTACT -->
## Contact

Lucas Ferrari - [Linkedin][linkedin] - ln.ferrari@hotmail.com

Project Link: [https://lnferrari.github.io/random-student-picker/][Random student picker]



<!-- LICENSE -->
## License

Distributed under the MIT License.



<!-- MARKDOWN LINKS & IMAGES -->
[main screenshot]: ./docs/main-random-picker.png
[rp-1.gif]: ./docs/randompicker1.gif
[rp-2.gif]: ./docs/randompicker2.gif
[issues]: https://github.com/Lnferrari/random-student-picker/issues
[Random student picker]: https://lnferrari.github.io/random-student-picker/
[linkedin]: https://www.linkedin.com/in/lucasferrari1/
