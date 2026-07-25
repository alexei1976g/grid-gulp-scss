/*window.onload = () => {
    let input = document.querySelector('#input');
    input.oninput = function () {
        let value = this.value.trim().toLowerCase();
        let list = document.querySelectorAll('.main-content section');

        if (value) {
            list.forEach(elem => {
                if (elem.innerText.toLowerCase().search(value) == -1) {
                    elem.classList.add('hide');
                }
            });
        }
         else {
            list.forEach(elem => {
                elem.classList.remove('hide');
            });
        }
    };
};*/




window.onload = () => {
  const input = document.querySelector('#input');
  const sections = document.querySelectorAll('.main-content section');

  const searchData = Array.from(sections).map(section => {
    const heading = section.querySelector('h3');
    const titleText = heading ? heading.innerText.trim().toLowerCase() : '';
    const sectionId = section.id ? section.id.toLowerCase() : '';
    return {
      element: section,
      title: titleText,
      id: sectionId
    };
  });

  input.oninput = function () {
    const value = this.value.trim().toLowerCase();

    searchData.forEach(data => {
      const match = value
        ? data.title.includes(value) || data.id.includes(value)
        : true;

      data.element.classList.toggle('hide', !match);
    });
  };
};
