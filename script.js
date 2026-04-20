let input = document.querySelector('#field');
let button = document.querySelector('#button')


button.addEventListener('click', function () {
    let div = document.createElement('div');
    document.body.appendChild(div);

    for (let char of input.value) {
        let span = document.createElement('span');
        span.textContent = char;
        div.appendChild(span);
    }


    let spans = div.querySelectorAll('span');
    let coords = [];


    spans.forEach(function (span) {
        let rect = span.getBoundingClientRect();
        coords.push({
            x: rect.left,
            y: rect.top
        });
    });

    spans.forEach((span, index) => {
        span.style.position = 'absolute';
        span.style.left = coords[index].x + 'px';
        span.style.top = coords[index].y + 'px';
    });

})


let movedTarget;
let selection = document.createElement('div')
selection.id = 'selection';
document.body.append(selection)

let movedElements = [];
let startX, startY;
let isSelecting;

document.body.addEventListener('mousedown', function (event) {
    if (event.ctrlKey && event.target.tagName === 'SPAN') {
        event.target.classList.add('selected');
        return;
    }

    if (event.target.tagName == 'SPAN') {
        event.target.dataset.oldX = event.target.offsetLeft;
        event.target.dataset.oldY = event.target.offsetTop;

        if (event.target.classList.contains('selected')) {
            movedElements = Array.from(document.querySelectorAll('.selected'));
        } else {
            movedElements = [event.target];
        }

        movedElements.forEach(function (elem) {
            elem.classList.add('moved');
            elem.offsetX = event.clientX - elem.offsetLeft;
            elem.offsetY = event.clientY - elem.offsetTop;
        });

    } else {
        if (event.target.tagName == 'INPUT' || event.target.tagName == 'BUTTON') return;

        isSelecting = true;
        startX = event.clientX;
        startY = event.clientY;

        selection.style.left = startX + 'px';
        selection.style.top = startY + 'px';
        selection.style.width = '0px';
        selection.style.height = '0px';

        selection.style.display = 'block';
    }

})


let isCtrlPressed = false;

document.addEventListener('keydown', function (elem) {
    if (elem.key == 'Control') isCtrlPressed = true;
});

document.addEventListener('keyup', function (elem) {
    if (elem.key == 'Control') isCtrlPressed = false;
});

let isMouseDown = false;

document.addEventListener('mousedown', function () {
    isMouseDown = true;
});

document.addEventListener('mouseup', function () {
    isMouseDown = false;
});


document.addEventListener('mousemove', function (event) {
    if (isCtrlPressed && isMouseDown && event.target.tagName == 'SPAN') {
        event.target.classList.add('selected');
        return;
    }

    if (movedElements.length > 0) {
        movedElements.forEach(function (elem) {
            elem.style.left = (event.clientX - (elem.offsetX || 0)) + 'px';
            elem.style.top = (event.clientY - (elem.offsetY || 0)) + 'px';
        });
    }

    if (isSelecting) {
        let currentX = event.clientX;
        let currentY = event.clientY;

        let left = Math.min(startX, currentX);
        let top = Math.min(startY, currentY);
        let width = Math.abs(startX - currentX);
        let height = Math.abs(startY - currentY);

        selection.style.left = left + 'px';
        selection.style.top = top + 'px';
        selection.style.width = width + 'px';
        selection.style.height = height + 'px';
    }
})



document.addEventListener('mouseup', function (event) {
    if (movedElements.length == 1) {
        let elem = movedElements[0];
        elem.style.visibility = 'hidden';
        let targetBelow = document.elementFromPoint(event.clientX, event.clientY);
        elem.style.visibility = 'visible';

        if (targetBelow && targetBelow.tagName == 'SPAN' && targetBelow !== elem) {


            targetBelow.classList.add('moved');
            targetBelow.style.left = elem.dataset.oldX + 'px';
            targetBelow.style.top = elem.dataset.oldY + 'px';

        }
    }

    if (isSelecting) {
        let selCoords = selection.getBoundingClientRect();
        let spans = document.querySelectorAll('span');

        for (let span of spans) {
            let spCoords = span.getBoundingClientRect();
            if (
                selCoords.left < spCoords.left &&
                selCoords.top < spCoords.top &&
                selCoords.right > spCoords.right &&
                selCoords.bottom > spCoords.bottom
            ) {
                console.log(span)
                span.classList.add('selected')

            } else if (!event.ctrlKey) {
                span.classList.remove('selected')

            }


        }
    }

    selection.style.display = 'none';
    movedElements = [];
})

