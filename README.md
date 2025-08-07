### Screenshot

![desktop solution](<Screenshot 2025-08-07 124508.png>)
![phone solution](<Screenshot 2025-08-07 124546.png>)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

Throughout this exercise I learned the role of em and rem units, the use of the display grid to arrange the elements on my page and some mistakes to avoid when assigning values to margin and height.

```css
.elements {
  margin-top: 4em;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-left: 8em;
}
```

```js
if (!isOpen) {
  console.log("click");
  anim.classList.add("enter");
  ul.style.display = "flex";
  ul.className = "uli";
  item.forEach((li) => {
    li.className = "lii";
  });
  items.forEach((its) => {
    its.className = "lia";
  });
  document.body.className = "noscroll";
  hamb.src = "images/icon-close.svg";
}
```

### Useful resources

- [google fonts](https://www.googlefonts.com)

## Author

- Frontend Mentor - [Dongmo2007](https://www.frontendmentor.io/profile/Dongmo2007)
