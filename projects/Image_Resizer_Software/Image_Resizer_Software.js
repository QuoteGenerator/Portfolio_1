document.addEventListener("DOMContentLoaded", function() {
    const fileInput = document.querySelector(".resizer_file");
    const widthInput = document.querySelector(".resizer_input_width");
    const heightInput = document.querySelector(".resizer_input_height");
    const aspectToggle = document.querySelector(".resizer_aspect");
    const canvas = document.querySelector(".resizer_canvas");
    const canvasCtx = canvas.getContext("2d");
    const saveButton = document.querySelector(".saveImageButton"); // Select the save button

    let activeImage, originalWidthToHeightRation;

    fileInput.addEventListener("change", e => {
        const reader = new FileReader();

        reader.addEventListener("load", () => {
            openImage(reader.result);
        });

        reader.readAsDataURL(e.target.files[0]);
    });

    widthInput.addEventListener("change", () => {
        if (!activeImage) return;

        const heightValue = aspectToggle.checked ? widthInput.value / originalWidthToHeightRation : heightInput.value;

        resize(widthInput.value, heightValue);
    });

    heightInput.addEventListener("change", () => {
        if (!activeImage) return;

        const widthValue = aspectToggle.checked ? heightInput.value * originalWidthToHeightRation : widthInput.value;

        resize(widthValue, heightInput.value);
    });

    saveButton.addEventListener("click", () => {
        if (!activeImage) return;

        const link = document.createElement("a"); // Create a link element
        link.download = "resized-image.png"; // Specify the filename
        link.href = canvas.toDataURL("image/png"); // Get the data URL of the canvas
        link.click(); // Trigger a download
    });

    function openImage(imageSrc) {
        activeImage = new Image();

        activeImage.addEventListener("load", () => {
            originalWidthToHeightRation = activeImage.width / activeImage.height;

            resize(activeImage.width, activeImage.height);
        });
        activeImage.src = imageSrc;
    }

    function resize(width, height) {
        canvas.width = width;
        canvas.height = height;
        widthInput.value = width;
        heightInput.value = height;

        canvasCtx.drawImage(activeImage, 0, 0, width, height);
    }
});