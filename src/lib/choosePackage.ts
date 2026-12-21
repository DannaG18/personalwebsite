/**
 * Guarda el paquete elegido para preseleccionarlo en el formulario de contacto,
 * tanto en la misma página (evento) como al venir de otra página (sessionStorage).
 */
export const PACKAGE_KEY = 'chosen-package';

export function choosePackage(name: string) {
  try {
    sessionStorage.setItem(PACKAGE_KEY, name);
  } catch {
    /* sin almacenamiento */
  }
  window.dispatchEvent(new CustomEvent('choose-package', { detail: name }));
}

export function takeChosenPackage(): string | null {
  try {
    const value = sessionStorage.getItem(PACKAGE_KEY);
    sessionStorage.removeItem(PACKAGE_KEY);
    return value;
  } catch {
    return null;
  }
}
