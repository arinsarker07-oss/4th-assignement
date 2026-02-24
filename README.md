1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
 ans:: getElementById and getElementsByClassName are dedicated methods that target specific attributes (ID or Class)
 querySelector and querySelectorAll use CSS selector syntax to provide maximum flexibility for finding one or many elements.

2. How do you create and insert a new element into the DOM?
 ans:: To create and insert a new element create the element, configure its content/attributes, and append it to a parent node.

3. What is Event Bubbling? And how does it work?
ans::Event Bubbling is a type of event propagation in the HTML DOM where an event triggers on the deepest possible element (the target) and
then "bubbles up" through its ancestors in the DOM tree, triggering their event handlers in order.

4. What is Event Delegation in JavaScript? Why is it useful?
ans::Event Delegation is a design pattern in JavaScript where you attach a single event listener to a parent element instead of attaching multiple
 listeners to its individual children.

5. What is the difference between preventDefault() and stopPropagation() methods?
 ans: preventDefault() → Stops the browser’s default action (e.g., form submit, link redirect).
   stopPropagation() → Stops the event from bubbling up to parent elements.
