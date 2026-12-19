(() => {
  const fragment = location.hash.slice(1);
  if (!fragment) return;

  const fields = new URLSearchParams(fragment);
  const keys = [...fields.keys()];
  const title = fields.get('t')?.trim();
  const id = fields.get('id');
  const year = fields.get('y');
  const tmdb = id?.match(/^tmdb:(movie|tv):([0-9]{1,19})$/);
  const validTmdb = tmdb && BigInt(tmdb[2]) > 0n && BigInt(tmdb[2]) <= 9223372036854775807n;
  const heading = document.getElementById('title');
  const intro = document.getElementById('intro');

  if (fragment.length > 8130 || keys.length !== new Set(keys).size ||
      keys.some(key => !['v', 't', 'id', 'y'].includes(key)) || fields.get('v') !== '1' ||
      !title || title.length > 256 || /[\x00-\x1f\x7f-\x9f]/.test(title) ||
      (id !== null && !validTmdb && !['demo:orbit', 'demo:series'].includes(id)) ||
      (year !== null && !/^[1-9][0-9]{0,3}$/.test(year))) {
    heading.textContent = 'Ссылка не открывается';
    intro.textContent = 'Попросите поделиться фильмом или сериалом ещё раз.';
    intro.toggleAttribute('data-error', true);
    return;
  }

  heading.textContent = title;
  intro.textContent = 'С вами поделились этим названием. Откройте его в приложении MJ Watch.';

  if (year) {
    const detail = document.getElementById('detail');
    detail.textContent = year;
    detail.hidden = false;
  }

  const open = document.getElementById('open');
  open.href = 'mjwatch://title/#' + fields.toString();
  open.hidden = false;
  document.getElementById('hint').hidden = false;

  if (validTmdb) {
    document.getElementById('kind').textContent = tmdb[1] === 'movie' ? 'Фильм' : 'Сериал';
    const info = document.getElementById('tmdb');
    info.href = `https://www.themoviedb.org/${tmdb[1]}/${tmdb[2]}`;
    info.hidden = false;
  }
})();
