// The Story: We want an app that once it measures a kid's height..
// can display whether the child is tall enough to ride the rollercoaster.
// We're tasked with building the function that will display the right message to the child.

var childHeight = 36;

function displayIfChildIsAbleToRideTheRollerCoaster(childHeight) {
    if (childHeight > 52) {
        console.log("Get on that ride, kiddo!")
    } else {
        console.log("Sorry kiddo. Maybe next year.")
    }
}

