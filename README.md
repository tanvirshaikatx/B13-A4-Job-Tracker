1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Answer: getElementById is used to select only one element by its id. getElementsByClassName is used to select elements by class name, and many elements can have same class, so it returns a collection of elements. querySelector is use CSS selector like id, class, or tag.

2. How do you create and insert a new element into the DOM?
Answer: To create and insert a new element into DOM, first we use document.createElement to create the element. After creating it, we can add text or innerHTML inside it. Then we use appendChild or append to insert that element into a parent element in the DOM. So basically the steps are create element, add content, and then attach it to the page. 

3. What is Event Bubbling? And how does it work?
Answer: Event bubbling is a process where if we click on a child element, the event also go to its parent elements automatically. It starts from the element that was clicked and then moves upward to its parent

4. What is Event Delegation in JavaScript? Why is it useful?
Answer: Event delegation means adding one event listener to a parent element instead of adding event listener to many child elements. Because of event bubbling, the parent can detect which child was clicked. It is useful because it improves performance and reduces memory usage, especially when we have many similar elements like buttons or list items. Also it works well for dynamic elements that are added later to the DOM.

5. What is the difference between preventDefault() and stopPropagation() methods?
Answer: preventDefault is used to stop the default behavior of an element, like stopping a form from submitting or stopping a link from opening another page. It does not stop the event from moving to parent elements. stopPropagation is used to stop the event from bubbling up to parent elements.