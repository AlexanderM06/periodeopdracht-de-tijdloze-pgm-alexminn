(() => {
const sJSON = "https://www.pgm.gent/data/tijdloze/tijdloze.json";

//nav
const $top100link = document.getElementsByClassName('top100link')[0];
const $exitlink = document.getElementsByClassName('exitlink')[0];
const $newinlink = document.getElementsByClassName('newinlink')[0];

//sections zelf
const $top100 = document.getElementsByClassName('top100')[0];
const $exits = document.getElementsByClassName('exits')[0];
const $newin = document.getElementsByClassName('newin')[0];

const $favoriteButtons = document.getElementsByClassName('favorite_button');
const $favoriteSection = document.getElementsByClassName('favorites')[0];
const $mySongsSection = document.getElementsByClassName('my_songs')[0];
const $artistsHeader = document.getElementsByClassName('artistp')[0];
const $artistsSongSection = document.getElementsByClassName('artists')[0];

//loader
const $loader = document.getElementsByClassName('loader')[0];

function toggleDarkmode() {
    const savedTheme = localStorage.getItem("darkmode");
    if (savedTheme === "enabled") {
        document.body.classList.add("darkmode");
    }

    const darkModeToggle = document.getElementsByClassName("darkmodetoggle")[0];
    darkModeToggle.addEventListener("click", (e) => {
        e.preventDefault(); /* scr: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault*/
        document.body.classList.toggle("darkmode");
        if (document.body.classList.contains("darkmode")) {
            localStorage.setItem("darkmode", "enabled");
        } else {
            localStorage.removeItem("darkmode");
        }  
    });
}

function searchPara() {
    const params = new URLSearchParams(window.location.search);
    let id = "";
    if (params.has("id")) {
        id = params.get("id");
    }
    return params.get("id")
}

/*Index pagina*/
function generateHTMLForTrack(track) {
    searchPara();
    const rankup = differenceRank(track);
    return `
                <article class="card" data-id=${track.song_id}>
                    <button class="indexb"><p class="ranking">${track.position2024}${rankup}</p></button>
                    <div class="space_det_fav">
                        <div class="details">
                            <h3 class="title">${track.song_title}</h3>
                            <a class="artist" href=artist.html?id=${track.artist_id}>${track.name}</a>
                            <div class="album">
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17">
                                    <path d="M8.125 0C6.51803 0 4.94714 0.476523 3.611 1.36931C2.27485 2.2621 1.23344 3.53105 0.618482 5.0157C0.00352044 6.50035 -0.157382 8.13401 0.156123 9.71011C0.469628 11.2862 1.24346 12.7339 2.37976 13.8702C3.51606 15.0065 4.9638 15.7804 6.5399 16.0939C8.11599 16.4074 9.74966 16.2465 11.2343 15.6315C12.719 15.0166 13.9879 13.9752 14.8807 12.639C15.7735 11.3029 16.25 9.73197 16.25 8.125C16.2477 5.97081 15.391 3.90551 13.8677 2.38227C12.3445 0.85903 10.2792 0.00227486 8.125 0ZM8.125 15C6.76526 15 5.43605 14.5968 4.30546 13.8414C3.17487 13.0859 2.29368 12.0122 1.77333 10.7559C1.25298 9.49971 1.11683 8.11737 1.3821 6.78375C1.64738 5.45013 2.30216 4.22513 3.26364 3.26364C4.22513 2.30216 5.45014 1.64737 6.78376 1.3821C8.11738 1.11683 9.49971 1.25298 10.756 1.77333C12.0122 2.29368 13.0859 3.17487 13.8414 4.30545C14.5968 5.43604 15 6.76525 15 8.125C14.9979 9.94773 14.2729 11.6952 12.9841 12.9841C11.6952 14.2729 9.94773 14.9979 8.125 15ZM8.125 3.75C6.96506 3.75124 5.85298 4.21258 5.03278 5.03278C4.21258 5.85298 3.75124 6.96506 3.75 8.125C3.75 8.29076 3.68416 8.44973 3.56695 8.56694C3.44973 8.68415 3.29076 8.75 3.125 8.75C2.95924 8.75 2.80027 8.68415 2.68306 8.56694C2.56585 8.44973 2.5 8.29076 2.5 8.125C2.50166 6.63367 3.09482 5.20389 4.14936 4.14935C5.20389 3.09482 6.63367 2.50165 8.125 2.5C8.29076 2.5 8.44974 2.56585 8.56695 2.68306C8.68416 2.80027 8.75 2.95924 8.75 3.125C8.75 3.29076 8.68416 3.44973 8.56695 3.56694C8.44974 3.68415 8.29076 3.75 8.125 3.75ZM13.75 8.125C13.7483 9.61633 13.1552 11.0461 12.1007 12.1006C11.0461 13.1552 9.61634 13.7483 8.125 13.75C7.95924 13.75 7.80027 13.6842 7.68306 13.5669C7.56585 13.4497 7.5 13.2908 7.5 13.125C7.5 12.9592 7.56585 12.8003 7.68306 12.6831C7.80027 12.5658 7.95924 12.5 8.125 12.5C9.28494 12.4988 10.397 12.0374 11.2172 11.2172C12.0374 10.397 12.4988 9.28494 12.5 8.125C12.5 7.95924 12.5659 7.80027 12.6831 7.68306C12.8003 7.56585 12.9592 7.5 13.125 7.5C13.2908 7.5 13.4497 7.56585 13.5669 7.68306C13.6842 7.80027 13.75 7.95924 13.75 8.125ZM10.625 8.125C10.625 7.63055 10.4784 7.1472 10.2037 6.73607C9.92897 6.32495 9.53853 6.00452 9.08171 5.8153C8.6249 5.62608 8.12223 5.57657 7.63728 5.67304C7.15233 5.7695 6.70687 6.0076 6.35724 6.35723C6.00761 6.70686 5.7695 7.15232 5.67304 7.63727C5.57658 8.12223 5.62609 8.62489 5.8153 9.08171C6.00452 9.53852 6.32496 9.92897 6.73608 10.2037C7.1472 10.4784 7.63055 10.625 8.125 10.625C8.78804 10.625 9.42393 10.3616 9.89277 9.89277C10.3616 9.42393 10.625 8.78804 10.625 8.125ZM6.875 8.125C6.875 7.87777 6.94831 7.6361 7.08567 7.43054C7.22302 7.22498 7.41824 7.06476 7.64665 6.97015C7.87506 6.87554 8.12639 6.85079 8.36887 6.89902C8.61134 6.94725 8.83407 7.0663 9.00889 7.24112C9.1837 7.41593 9.30275 7.63866 9.35099 7.88114C9.39922 8.12361 9.37446 8.37495 9.27985 8.60335C9.18524 8.83176 9.02503 9.02699 8.81947 9.16434C8.6139 9.30169 8.37223 9.375 8.125 9.375C7.79348 9.375 7.47554 9.2433 7.24112 9.00888C7.0067 8.77446 6.875 8.45652 6.875 8.125Z"/>
                                </svg>
                                <p class="album_1">${track.album_title} - ${track.release_year}</p>
                            </div>
                        </div>
                        <button class="indexb favorite_button" data-id=${track.song_id}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path d="M12 20.9999L10.55 19.6999C8.86667 18.1832 7.475 16.8749 6.375 15.7749C5.275 14.6749 4.4 13.6916 3.75 12.8249C3.1 11.9416 2.64167 11.1332 2.375 10.3999C2.125 9.66657 2 8.91657 2 8.1499C2 6.58324 2.525 5.2749 3.575 4.2249C4.625 3.1749 5.93333 2.6499 7.5 2.6499C8.36667 2.6499 9.19167 2.83324 9.975 3.1999C10.7583 3.56657 11.4333 4.08324 12 4.7499C12.5667 4.08324 13.2417 3.56657 14.025 3.1999C14.8083 2.83324 15.6333 2.6499 16.5 2.6499C18.0667 2.6499 19.375 3.1749 20.425 4.2249C21.475 5.2749 22 6.58324 22 8.1499C22 8.91657 21.8667 9.66657 21.6 10.3999C21.35 11.1332 20.9 11.9416 20.25 12.8249C19.6 13.6916 18.725 14.6749 17.625 15.7749C16.525 16.8749 15.1333 18.1832 13.45 19.6999L12 20.9999ZM12 18.2999C13.6 16.8666 14.9167 15.6416 15.95 14.6249C16.9833 13.5916 17.8 12.6999 18.4 11.9499C19 11.1832 19.4167 10.5082 19.65 9.9249C19.8833 9.3249 20 8.73324 20 8.1499C20 7.1499 19.6667 6.31657 19 5.6499C18.3333 4.98324 17.5 4.6499 16.5 4.6499C15.7167 4.6499 14.9917 4.8749 14.325 5.3249C13.6583 5.75824 13.2 6.31657 12.95 6.9999H11.05C10.8 6.31657 10.3417 5.75824 9.675 5.3249C9.00833 4.8749 8.28333 4.6499 7.5 4.6499C6.5 4.6499 5.66667 4.98324 5 5.6499C4.33333 6.31657 4 7.1499 4 8.1499C4 8.73324 4.11667 9.3249 4.35 9.9249C4.58333 10.5082 5 11.1832 5.6 11.9499C6.2 12.6999 7.01667 13.5916 8.05 14.6249C9.08333 15.6416 10.4 16.8666 12 18.2999Z"/>
                            </svg>
                        </button>
                    </div>
                </article>
    `
}

function generateHTMLForTracks(tracks) {
        let html = "";
        tracks.sort((a, b) => a.position2024 - b.position2024);
        for (const track of tracks) {
            if (track.position2024 !== null && track.position2024 <= 100) {
                html += generateHTMLForTrack(track);
            }
        }
        return html;
}

function differenceRank(track) {
    const difference = track.position2023 - track.position2024;
    if (difference && track.position2023 !== null && track.position2024 !== null) {
        if (difference > 0) {
            return `<span class="rankup">+${difference}</span>`
        } else {
            return `<span class="rankup">${difference}</span>`
        }
    } else {
        return "";
    }
}

function generateHTMLForNewTracks(newTracks) {
        let html = "";
        for (const Track of newTracks) {
            if (Track.position2023 == null && Track.position2024 !== null) {
                html += generateHTMLForTrack(Track);
            }
        }
        return html;
}

function generateHTMLForExitTrack (exitTrack) {
    searchPara();
    return `
                <article class="card" data-id=${exitTrack.song_id}>
                    <div class="space_det_fav">
                        <div class="details">
                            <h3 class="title">${exitTrack.song_title}</h3>
                            <a class="artist" href=artist.html?id=${exitTrack.artist_id}>${exitTrack.name}</a>
                            <div class="album">
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17">
                                    <path d="M8.125 0C6.51803 0 4.94714 0.476523 3.611 1.36931C2.27485 2.2621 1.23344 3.53105 0.618482 5.0157C0.00352044 6.50035 -0.157382 8.13401 0.156123 9.71011C0.469628 11.2862 1.24346 12.7339 2.37976 13.8702C3.51606 15.0065 4.9638 15.7804 6.5399 16.0939C8.11599 16.4074 9.74966 16.2465 11.2343 15.6315C12.719 15.0166 13.9879 13.9752 14.8807 12.639C15.7735 11.3029 16.25 9.73197 16.25 8.125C16.2477 5.97081 15.391 3.90551 13.8677 2.38227C12.3445 0.85903 10.2792 0.00227486 8.125 0ZM8.125 15C6.76526 15 5.43605 14.5968 4.30546 13.8414C3.17487 13.0859 2.29368 12.0122 1.77333 10.7559C1.25298 9.49971 1.11683 8.11737 1.3821 6.78375C1.64738 5.45013 2.30216 4.22513 3.26364 3.26364C4.22513 2.30216 5.45014 1.64737 6.78376 1.3821C8.11738 1.11683 9.49971 1.25298 10.756 1.77333C12.0122 2.29368 13.0859 3.17487 13.8414 4.30545C14.5968 5.43604 15 6.76525 15 8.125C14.9979 9.94773 14.2729 11.6952 12.9841 12.9841C11.6952 14.2729 9.94773 14.9979 8.125 15ZM8.125 3.75C6.96506 3.75124 5.85298 4.21258 5.03278 5.03278C4.21258 5.85298 3.75124 6.96506 3.75 8.125C3.75 8.29076 3.68416 8.44973 3.56695 8.56694C3.44973 8.68415 3.29076 8.75 3.125 8.75C2.95924 8.75 2.80027 8.68415 2.68306 8.56694C2.56585 8.44973 2.5 8.29076 2.5 8.125C2.50166 6.63367 3.09482 5.20389 4.14936 4.14935C5.20389 3.09482 6.63367 2.50165 8.125 2.5C8.29076 2.5 8.44974 2.56585 8.56695 2.68306C8.68416 2.80027 8.75 2.95924 8.75 3.125C8.75 3.29076 8.68416 3.44973 8.56695 3.56694C8.44974 3.68415 8.29076 3.75 8.125 3.75ZM13.75 8.125C13.7483 9.61633 13.1552 11.0461 12.1007 12.1006C11.0461 13.1552 9.61634 13.7483 8.125 13.75C7.95924 13.75 7.80027 13.6842 7.68306 13.5669C7.56585 13.4497 7.5 13.2908 7.5 13.125C7.5 12.9592 7.56585 12.8003 7.68306 12.6831C7.80027 12.5658 7.95924 12.5 8.125 12.5C9.28494 12.4988 10.397 12.0374 11.2172 11.2172C12.0374 10.397 12.4988 9.28494 12.5 8.125C12.5 7.95924 12.5659 7.80027 12.6831 7.68306C12.8003 7.56585 12.9592 7.5 13.125 7.5C13.2908 7.5 13.4497 7.56585 13.5669 7.68306C13.6842 7.80027 13.75 7.95924 13.75 8.125ZM10.625 8.125C10.625 7.63055 10.4784 7.1472 10.2037 6.73607C9.92897 6.32495 9.53853 6.00452 9.08171 5.8153C8.6249 5.62608 8.12223 5.57657 7.63728 5.67304C7.15233 5.7695 6.70687 6.0076 6.35724 6.35723C6.00761 6.70686 5.7695 7.15232 5.67304 7.63727C5.57658 8.12223 5.62609 8.62489 5.8153 9.08171C6.00452 9.53852 6.32496 9.92897 6.73608 10.2037C7.1472 10.4784 7.63055 10.625 8.125 10.625C8.78804 10.625 9.42393 10.3616 9.89277 9.89277C10.3616 9.42393 10.625 8.78804 10.625 8.125ZM6.875 8.125C6.875 7.87777 6.94831 7.6361 7.08567 7.43054C7.22302 7.22498 7.41824 7.06476 7.64665 6.97015C7.87506 6.87554 8.12639 6.85079 8.36887 6.89902C8.61134 6.94725 8.83407 7.0663 9.00889 7.24112C9.1837 7.41593 9.30275 7.63866 9.35099 7.88114C9.39922 8.12361 9.37446 8.37495 9.27985 8.60335C9.18524 8.83176 9.02503 9.02699 8.81947 9.16434C8.6139 9.30169 8.37223 9.375 8.125 9.375C7.79348 9.375 7.47554 9.2433 7.24112 9.00888C7.0067 8.77446 6.875 8.45652 6.875 8.125Z"/>
                                </svg>
                                <p class="album_1">${exitTrack.album_title} - ${exitTrack.release_year}</p>
                            </div>
                        </div>
                        <button class="indexb favorite_button" data-id=${exitTrack.song_id}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path d="M12 20.9999L10.55 19.6999C8.86667 18.1832 7.475 16.8749 6.375 15.7749C5.275 14.6749 4.4 13.6916 3.75 12.8249C3.1 11.9416 2.64167 11.1332 2.375 10.3999C2.125 9.66657 2 8.91657 2 8.1499C2 6.58324 2.525 5.2749 3.575 4.2249C4.625 3.1749 5.93333 2.6499 7.5 2.6499C8.36667 2.6499 9.19167 2.83324 9.975 3.1999C10.7583 3.56657 11.4333 4.08324 12 4.7499C12.5667 4.08324 13.2417 3.56657 14.025 3.1999C14.8083 2.83324 15.6333 2.6499 16.5 2.6499C18.0667 2.6499 19.375 3.1749 20.425 4.2249C21.475 5.2749 22 6.58324 22 8.1499C22 8.91657 21.8667 9.66657 21.6 10.3999C21.35 11.1332 20.9 11.9416 20.25 12.8249C19.6 13.6916 18.725 14.6749 17.625 15.7749C16.525 16.8749 15.1333 18.1832 13.45 19.6999L12 20.9999ZM12 18.2999C13.6 16.8666 14.9167 15.6416 15.95 14.6249C16.9833 13.5916 17.8 12.6999 18.4 11.9499C19 11.1832 19.4167 10.5082 19.65 9.9249C19.8833 9.3249 20 8.73324 20 8.1499C20 7.1499 19.6667 6.31657 19 5.6499C18.3333 4.98324 17.5 4.6499 16.5 4.6499C15.7167 4.6499 14.9917 4.8749 14.325 5.3249C13.6583 5.75824 13.2 6.31657 12.95 6.9999H11.05C10.8 6.31657 10.3417 5.75824 9.675 5.3249C9.00833 4.8749 8.28333 4.6499 7.5 4.6499C6.5 4.6499 5.66667 4.98324 5 5.6499C4.33333 6.31657 4 7.1499 4 8.1499C4 8.73324 4.11667 9.3249 4.35 9.9249C4.58333 10.5082 5 11.1832 5.6 11.9499C6.2 12.6999 7.01667 13.5916 8.05 14.6249C9.08333 15.6416 10.4 16.8666 12 18.2999Z"/>
                            </svg>
                        </button>
                    </div>
                </article>
    `
}

function generateHTMLForExitTracks(exitTracks) {
        let html = "";
        for (const exitTrack of exitTracks) {
            if (exitTrack.position2022 !== null && exitTrack.position2023 !== null && exitTrack.position2024 == null) {
                html += generateHTMLForExitTrack(exitTrack);
            }
        }
        return html;
}



//Favorite & Custom Tracks Pagina
function generateHTMLForFavoriteTrack(favoriteTrack) {
        searchPara();
        return `
                <article class="card" data-id=${favoriteTrack.song_id}>
                    <div class="space_det_fav">
                        <div class="details">
                            <h3 class="title" data-id=${favoriteTrack.song_id}>${favoriteTrack.song_title}</h3>
                            <a class="artist" href=artist.html?id=${favoriteTrack.artist_id}>${favoriteTrack.name}</a>
                            <div class="album">
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17">
                                    <path d="M8.125 0C6.51803 0 4.94714 0.476523 3.611 1.36931C2.27485 2.2621 1.23344 3.53105 0.618482 5.0157C0.00352044 6.50035 -0.157382 8.13401 0.156123 9.71011C0.469628 11.2862 1.24346 12.7339 2.37976 13.8702C3.51606 15.0065 4.9638 15.7804 6.5399 16.0939C8.11599 16.4074 9.74966 16.2465 11.2343 15.6315C12.719 15.0166 13.9879 13.9752 14.8807 12.639C15.7735 11.3029 16.25 9.73197 16.25 8.125C16.2477 5.97081 15.391 3.90551 13.8677 2.38227C12.3445 0.85903 10.2792 0.00227486 8.125 0ZM8.125 15C6.76526 15 5.43605 14.5968 4.30546 13.8414C3.17487 13.0859 2.29368 12.0122 1.77333 10.7559C1.25298 9.49971 1.11683 8.11737 1.3821 6.78375C1.64738 5.45013 2.30216 4.22513 3.26364 3.26364C4.22513 2.30216 5.45014 1.64737 6.78376 1.3821C8.11738 1.11683 9.49971 1.25298 10.756 1.77333C12.0122 2.29368 13.0859 3.17487 13.8414 4.30545C14.5968 5.43604 15 6.76525 15 8.125C14.9979 9.94773 14.2729 11.6952 12.9841 12.9841C11.6952 14.2729 9.94773 14.9979 8.125 15ZM8.125 3.75C6.96506 3.75124 5.85298 4.21258 5.03278 5.03278C4.21258 5.85298 3.75124 6.96506 3.75 8.125C3.75 8.29076 3.68416 8.44973 3.56695 8.56694C3.44973 8.68415 3.29076 8.75 3.125 8.75C2.95924 8.75 2.80027 8.68415 2.68306 8.56694C2.56585 8.44973 2.5 8.29076 2.5 8.125C2.50166 6.63367 3.09482 5.20389 4.14936 4.14935C5.20389 3.09482 6.63367 2.50165 8.125 2.5C8.29076 2.5 8.44974 2.56585 8.56695 2.68306C8.68416 2.80027 8.75 2.95924 8.75 3.125C8.75 3.29076 8.68416 3.44973 8.56695 3.56694C8.44974 3.68415 8.29076 3.75 8.125 3.75ZM13.75 8.125C13.7483 9.61633 13.1552 11.0461 12.1007 12.1006C11.0461 13.1552 9.61634 13.7483 8.125 13.75C7.95924 13.75 7.80027 13.6842 7.68306 13.5669C7.56585 13.4497 7.5 13.2908 7.5 13.125C7.5 12.9592 7.56585 12.8003 7.68306 12.6831C7.80027 12.5658 7.95924 12.5 8.125 12.5C9.28494 12.4988 10.397 12.0374 11.2172 11.2172C12.0374 10.397 12.4988 9.28494 12.5 8.125C12.5 7.95924 12.5659 7.80027 12.6831 7.68306C12.8003 7.56585 12.9592 7.5 13.125 7.5C13.2908 7.5 13.4497 7.56585 13.5669 7.68306C13.6842 7.80027 13.75 7.95924 13.75 8.125ZM10.625 8.125C10.625 7.63055 10.4784 7.1472 10.2037 6.73607C9.92897 6.32495 9.53853 6.00452 9.08171 5.8153C8.6249 5.62608 8.12223 5.57657 7.63728 5.67304C7.15233 5.7695 6.70687 6.0076 6.35724 6.35723C6.00761 6.70686 5.7695 7.15232 5.67304 7.63727C5.57658 8.12223 5.62609 8.62489 5.8153 9.08171C6.00452 9.53852 6.32496 9.92897 6.73608 10.2037C7.1472 10.4784 7.63055 10.625 8.125 10.625C8.78804 10.625 9.42393 10.3616 9.89277 9.89277C10.3616 9.42393 10.625 8.78804 10.625 8.125ZM6.875 8.125C6.875 7.87777 6.94831 7.6361 7.08567 7.43054C7.22302 7.22498 7.41824 7.06476 7.64665 6.97015C7.87506 6.87554 8.12639 6.85079 8.36887 6.89902C8.61134 6.94725 8.83407 7.0663 9.00889 7.24112C9.1837 7.41593 9.30275 7.63866 9.35099 7.88114C9.39922 8.12361 9.37446 8.37495 9.27985 8.60335C9.18524 8.83176 9.02503 9.02699 8.81947 9.16434C8.6139 9.30169 8.37223 9.375 8.125 9.375C7.79348 9.375 7.47554 9.2433 7.24112 9.00888C7.0067 8.77446 6.875 8.45652 6.875 8.125Z"/>
                                </svg>
                                <p class="album_1">${favoriteTrack.album_title} - ${favoriteTrack.release_year}</p>
                            </div>
                        </div>
                        <a class="main_button respo delete" data-id=${favoriteTrack.song_id} data-title="${favoriteTrack.song_title}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M5.83301 17.5C5.37467 17.5 4.98231 17.3368 4.65592 17.0104C4.32954 16.684 4.16634 16.2917 4.16634 15.8333V5H3.33301V3.33333H7.49967V2.5H12.4997V3.33333H16.6663V5H15.833V15.8333C15.833 16.2917 15.6698 16.684 15.3434 17.0104C15.017 17.3368 14.6247 17.5 14.1663 17.5H5.83301ZM14.1663 5H5.83301V15.8333H14.1663V5ZM7.49967 14.1667H9.16634V6.66667H7.49967V14.1667ZM10.833 14.1667H12.4997V6.66667H10.833V14.1667Z" fill="black"/>
                            </svg>
                            <span>Verwijder</span>
                        </a>
                    </div>
                </article>
    `
}

function generateHTMLForFavoriteTracks(favoriteTracks) {
    let html = "";
    for (const favoriteTrack of favoriteTracks) {
        html += generateHTMLForFavoriteTrack(favoriteTrack);
    }
    return html;
}



//Functies voor de favorite/delete buttons & customtracks
function createCustomTrack() {
    const $form = document.querySelector('form');

    $form.addEventListener('submit', function(e) {
        const nummer = document.getElementById('nummer').value; //.value -> scr: https://stackoverflow.com/questions/3547035/getting-html-form-values
        const artiest = document.getElementById('artiest').value;
        const album = document.getElementById('album').value;
        const jaartal = document.getElementById('jaartal').value;
        
        const newTrack = {
            song_title: nummer,
            name: artiest,
            album_title: album,
            release_year: jaartal
        };
        
        let customTracks = JSON.parse(localStorage.getItem('customTracks')) || [];
        customTracks.push(newTrack);
        localStorage.setItem('customTracks', JSON.stringify(customTracks));
    });
}

function favoriteButton() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    for (const favoriteButton of $favoriteButtons) {
        const songId = favoriteButton.dataset.id;
        if (favorites.indexOf(songId) !== -1) {
            favoriteButton.classList.add('favorited');
        }

        favoriteButton.addEventListener('click', function() {
            let favorites = JSON.parse(localStorage.getItem('favorites')) || []; // || [] -> scr: https://stackoverflow.com/questions/15844213/what-does-variable-variable-mean-in-javascript
            
            if (favorites.indexOf(songId) !== -1) {
                favorites.splice(favorites.indexOf(songId), 1);
            } else {
                favorites.push(songId);
            }
            
            favoriteButton.classList.toggle('favorited');
            localStorage.setItem('favorites', JSON.stringify(favorites));
        });
    }
}

function deleteButton() {
    const deleteButtons = document.querySelectorAll('.favorites .main_button.respo.delete')
    deleteButtons.forEach(deleteButton => {
        deleteButton.addEventListener('click', function(){
            const songId = deleteButton.dataset.id;
            const songTitle = deleteButton.dataset.title;
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            let customTracks = JSON.parse(localStorage.getItem('customTracks')) || [];

            const index = favorites.indexOf(songId);
            if (index !== -1) {
                favorites.splice(index, 1);
            }

            const i = customTracks.findIndex(track => track.song_title === songTitle);
            if (i !== -1) {
                customTracks.splice(i, 1);
            }

            localStorage.setItem('favorites', JSON.stringify(favorites))
            localStorage.setItem('customTracks', JSON.stringify(customTracks));
            location.reload(); /*https://www.oreateai.com/blog/how-to-reload-page-in-js/111229b55c5d4544e2acc9ad2198ddc0*/
        })
    });
}



//Artist Pagina

function generateHTMLForHeaderArtistPage(hArtist) {
    return `
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                <path d="M26 0c14.36 0 26 11.64 26 26S40.36 52 26 52 0 40.36 0 26 11.64 0 26 0Zm0 7a19 19 0 1 0 19 19A19.02 19.02 0 0 0 26 7Zm-3.137 3.232A16.078 16.078 0 0 1 42.077 26 16.094 16.094 0 0 1 26 42.077a16.077 16.077 0 0 1-3.137-31.845Zm14.83 14.306A1.462 1.462 0 0 0 36.23 26 10.242 10.242 0 0 1 26 36.23a1.462 1.462 0 0 0 0 2.924A13.169 13.169 0 0 0 39.154 26a1.462 1.462 0 0 0-1.462-1.462Zm-9.456-3.94a5.847 5.847 0 1 0-4.472 10.805A5.847 5.847 0 0 0 28.237 20.6ZM24.882 23.3a2.923 2.923 0 1 1 2.239 5.4 2.923 2.923 0 0 1-2.24-5.4ZM26 12.846A13.169 13.169 0 0 0 12.846 26a1.462 1.462 0 0 0 2.924 0A10.242 10.242 0 0 1 26 15.77a1.462 1.462 0 0 0 0-2.924Z"/>
            </svg>
        </div>

        <section>
            <a href="index.html">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path d="M7.825 13L13.425 18.6L12 20L4 12L12 4L13.425 5.4L7.825 11H20V13H7.825Z" fill="black"/>
                </svg>
            </a>
            <h2 class="artist">${hArtist.name}</h2>
        </section>
    `
}

function generateHTMLForSongArtistPage(sArtist) {
    return `
            <article class="card">
                <div class="space_det_fav">
                    <div class="details">
                        <h3 class="title">${sArtist.song_title}</h3>
                        <div class="album">
                            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17">
                                <path d="M8.125 0C6.51803 0 4.94714 0.476523 3.611 1.36931C2.27485 2.2621 1.23344 3.53105 0.618482 5.0157C0.00352044 6.50035 -0.157382 8.13401 0.156123 9.71011C0.469628 11.2862 1.24346 12.7339 2.37976 13.8702C3.51606 15.0065 4.9638 15.7804 6.5399 16.0939C8.11599 16.4074 9.74966 16.2465 11.2343 15.6315C12.719 15.0166 13.9879 13.9752 14.8807 12.639C15.7735 11.3029 16.25 9.73197 16.25 8.125C16.2477 5.97081 15.391 3.90551 13.8677 2.38227C12.3445 0.85903 10.2792 0.00227486 8.125 0ZM8.125 15C6.76526 15 5.43605 14.5968 4.30546 13.8414C3.17487 13.0859 2.29368 12.0122 1.77333 10.7559C1.25298 9.49971 1.11683 8.11737 1.3821 6.78375C1.64738 5.45013 2.30216 4.22513 3.26364 3.26364C4.22513 2.30216 5.45014 1.64737 6.78376 1.3821C8.11738 1.11683 9.49971 1.25298 10.756 1.77333C12.0122 2.29368 13.0859 3.17487 13.8414 4.30545C14.5968 5.43604 15 6.76525 15 8.125C14.9979 9.94773 14.2729 11.6952 12.9841 12.9841C11.6952 14.2729 9.94773 14.9979 8.125 15ZM8.125 3.75C6.96506 3.75124 5.85298 4.21258 5.03278 5.03278C4.21258 5.85298 3.75124 6.96506 3.75 8.125C3.75 8.29076 3.68416 8.44973 3.56695 8.56694C3.44973 8.68415 3.29076 8.75 3.125 8.75C2.95924 8.75 2.80027 8.68415 2.68306 8.56694C2.56585 8.44973 2.5 8.29076 2.5 8.125C2.50166 6.63367 3.09482 5.20389 4.14936 4.14935C5.20389 3.09482 6.63367 2.50165 8.125 2.5C8.29076 2.5 8.44974 2.56585 8.56695 2.68306C8.68416 2.80027 8.75 2.95924 8.75 3.125C8.75 3.29076 8.68416 3.44973 8.56695 3.56694C8.44974 3.68415 8.29076 3.75 8.125 3.75ZM13.75 8.125C13.7483 9.61633 13.1552 11.0461 12.1007 12.1006C11.0461 13.1552 9.61634 13.7483 8.125 13.75C7.95924 13.75 7.80027 13.6842 7.68306 13.5669C7.56585 13.4497 7.5 13.2908 7.5 13.125C7.5 12.9592 7.56585 12.8003 7.68306 12.6831C7.80027 12.5658 7.95924 12.5 8.125 12.5C9.28494 12.4988 10.397 12.0374 11.2172 11.2172C12.0374 10.397 12.4988 9.28494 12.5 8.125C12.5 7.95924 12.5659 7.80027 12.6831 7.68306C12.8003 7.56585 12.9592 7.5 13.125 7.5C13.2908 7.5 13.4497 7.56585 13.5669 7.68306C13.6842 7.80027 13.75 7.95924 13.75 8.125ZM10.625 8.125C10.625 7.63055 10.4784 7.1472 10.2037 6.73607C9.92897 6.32495 9.53853 6.00452 9.08171 5.8153C8.6249 5.62608 8.12223 5.57657 7.63728 5.67304C7.15233 5.7695 6.70687 6.0076 6.35724 6.35723C6.00761 6.70686 5.7695 7.15232 5.67304 7.63727C5.57658 8.12223 5.62609 8.62489 5.8153 9.08171C6.00452 9.53852 6.32496 9.92897 6.73608 10.2037C7.1472 10.4784 7.63055 10.625 8.125 10.625C8.78804 10.625 9.42393 10.3616 9.89277 9.89277C10.3616 9.42393 10.625 8.78804 10.625 8.125ZM6.875 8.125C6.875 7.87777 6.94831 7.6361 7.08567 7.43054C7.22302 7.22498 7.41824 7.06476 7.64665 6.97015C7.87506 6.87554 8.12639 6.85079 8.36887 6.89902C8.61134 6.94725 8.83407 7.0663 9.00889 7.24112C9.1837 7.41593 9.30275 7.63866 9.35099 7.88114C9.39922 8.12361 9.37446 8.37495 9.27985 8.60335C9.18524 8.83176 9.02503 9.02699 8.81947 9.16434C8.6139 9.30169 8.37223 9.375 8.125 9.375C7.79348 9.375 7.47554 9.2433 7.24112 9.00888C7.0067 8.77446 6.875 8.45652 6.875 8.125Z"/>
                            </svg>
                            <p class="album_1">${sArtist.album_title} - ${sArtist.release_year}</p>
                        </div>
                    </div>
                    <a class="main_button respo">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
                            <path d="M6.6665 15.8333V4.16663L15.8332 9.99996L6.6665 15.8333Z"/>
                        </svg>
                        <span>Play</span>
                    </a>
                </div>
            </article>
    ` 
}

function generateHTMLForSongsArtistPage(sArtists) {
    const artistId = searchPara();
    let html = "";
    for (const sArtist of sArtists) {
        if (sArtist.artist_id == artistId) {
            html += generateHTMLForSongArtistPage(sArtist);
        }
    }
    return html;
}



//Fetchen en inladen function
async function loadDataIndex() {     
    const firstVisit = localStorage.getItem('hasVisited');
    
    if (firstVisit == null && $loader) {
        $loader.classList.add('active');
        await new Promise(resolve => setTimeout(resolve, 3000));
        localStorage.setItem('hasVisited', 'true');
    }

    $top100link.addEventListener('click', function() {
        $top100link.classList.add('active');
        $exitlink.classList.remove('active');
        $newinlink.classList.remove('active');

        $top100.classList.add('active');
        $exits.classList.remove('active');
        $newin.classList.remove('active');
    });

    $exitlink.addEventListener('click', function() {
        $top100link.classList.remove('active');
        $exitlink.classList.add('active');
        $newinlink.classList.remove('active');

        $top100.classList.remove('active');
        $exits.classList.add('active');
        $newin.classList.remove('active');
    });

    $newinlink.addEventListener('click', function() {
        $top100link.classList.remove('active');
        $exitlink.classList.remove('active');
        $newinlink.classList.add('active');

        $top100.classList.remove('active');
        $exits.classList.remove('active');
        $newin.classList.add('active');
    });
    
    const response = await fetch(sJSON);      
    const data = await response.json();     
    
    $top100.innerHTML = generateHTMLForTracks(data);
    $exits.innerHTML = generateHTMLForExitTracks(data);
    $newin.innerHTML = generateHTMLForNewTracks(data);
    $loader.classList.remove('active');
    
    favoriteButton();
}

async function loadDataFavorite() { 
    const response = await fetch(sJSON);      
    const data = await response.json();
    
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    let customTracks = JSON.parse(localStorage.getItem('customTracks')) || [];
    const favoriteTracks = data.filter(track => favorites.indexOf(String(track.song_id)) !== -1);
    const allTracks = [...customTracks, ...favoriteTracks];
    $favoriteSection.innerHTML = generateHTMLForFavoriteTracks(allTracks);

    deleteButton();
} 

async function loadCustomSongs() {
    let customTracks = JSON.parse(localStorage.getItem('customTracks')) || [];
    $mySongsSection.innerHTML = generateHTMLForFavoriteTracks(customTracks);
    deleteButton();
}

async function loadDataArtists() {
    const artistId = searchPara();
    const aJSON = `https://www.pgm.gent/data/tijdloze/artists/${artistId}.json`;
    const hresponse = await fetch(aJSON);      
    const hData = await hresponse.json();

    const sresponse = await fetch(sJSON);      
    const sData = await sresponse.json();

    $artistsHeader.innerHTML = generateHTMLForHeaderArtistPage(hData);
    $artistsHeader.style.backgroundImage = `url(${hData.image})` 
    $artistsSongSection.innerHTML = generateHTMLForSongsArtistPage(sData);
}

toggleDarkmode();       
loadDataIndex();
loadDataFavorite();
loadDataArtists();
createCustomTrack();
loadCustomSongs();

})();