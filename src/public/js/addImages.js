document.addEventListener("DOMContentLoaded", () => {
  const galleryContainer = document.getElementById('gallery-container');

  // Function to create a single image item
  function createImageItem(imageName) {
    // The base path for the images
    const imagePath = `assets/${imageName}`;

    // Create the necessary HTML elements based on your example
    const divItem = document.createElement('div');
    divItem.className = 'item col-md-12 col-sm-12 col-xs-12';

    const aLink = document.createElement('a');
    aLink.href = imagePath;
    aLink.setAttribute('data-lightbox', 'image-gallery'); // Use a consistent name
    aLink.setAttribute('data-title', imageName); // Optional: adds a title to the lightbox

    const divThumb = document.createElement('div');
    divThumb.className = 'thumb';

    const divHoverEffect = document.createElement('div');
    divHoverEffect.className = 'hover-effect';

    const divHoverContent = document.createElement('div');
    divHoverContent.className = 'hover-content';

    const h1 = document.createElement('h1');
    h1.innerHTML = imageName.split('.')[0]; // Use the file name as the title

    const p = document.createElement('p');
    p.textContent = 'Awesome Subtitle Goes Here';

    const divImage = document.createElement('div');
    divImage.className = 'image';

    const img = document.createElement('img');
    img.src = imagePath;

    // Append all the elements together
    divHoverContent.appendChild(h1);
    divHoverContent.appendChild(p);
    divHoverEffect.appendChild(divHoverContent);
    divImage.appendChild(img);
    divThumb.appendChild(divHoverEffect);
    divThumb.appendChild(divImage);
    aLink.appendChild(divThumb);
    divItem.appendChild(aLink);

    return divItem;
  }

  // Fetch the list of images from the server
  fetch('/api/images')
    .then(response => response.json())
    .then(images => {
      console.log("images", images)
      if (images && images.length > 0) {
        images.forEach(imageName => {
          const imageElement = createImageItem(imageName);
          galleryContainer.appendChild(imageElement);
        });
      } else {
        galleryContainer.innerHTML = '<p>No images found in the assets folder.</p>';
      }
    })
    .catch(error => {
      console.error('Error fetching images:', error);
      galleryContainer.innerHTML = '<p>Error loading images. Please check the server connection.</p>';
    });
});
