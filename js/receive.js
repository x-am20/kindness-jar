const jar = document.getElementById("jar-container");
const hint = document.getElementById("jar-hint");

jar.addEventListener("click", function(e)
{
    e.preventDefault();
    jar.classList.add("jar-opening");
    hint.textContent = "Opening your little jar... ✨";
    setTimeout(function()
    {
        window.location.href = "message.html";
    }, 900);
});
