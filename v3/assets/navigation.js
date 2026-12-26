(() => {
    'use strict';

    const toggle = document.querySelector('.menu-toggle');
    const navigation = document.getElementById('primary-navigation');

    if (!toggle || !navigation) {
        return;
    }

    const desktop = window.matchMedia('(min-width: 768px)');

    function setMenuState(expanded) {
        toggle.setAttribute('aria-expanded', String(expanded));
        navigation.hidden = !expanded;
    }

    function synchronizeNavigation() {
        if (desktop.matches) {
            setMenuState(true);

            if (document.activeElement === toggle) {
                navigation.querySelector('a')?.focus();
            }

            toggle.hidden = true;
        } else {
            toggle.hidden = false;

            if (navigation.contains(document.activeElement)) {
                toggle.focus();
            }

            setMenuState(false);
        }
    }

    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';

        setMenuState(!expanded);
    });

    document.addEventListener('keydown', (event) => {
        if (
            event.key === 'Escape' &&
            !desktop.matches &&
            toggle.getAttribute('aria-expanded') === 'true' &&
            (
                navigation.contains(document.activeElement) ||
                document.activeElement === toggle
            )
        ) {
            setMenuState(false);
            toggle.focus();
        }
    });

    desktop.addEventListener('change', synchronizeNavigation);

    synchronizeNavigation();
})();
