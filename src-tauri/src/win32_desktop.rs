use tauri::WebviewWindow;

#[cfg(target_os = "windows")]
pub fn configure_widget_window(window: &WebviewWindow) {
    use windows_sys::Win32::Foundation::HWND;
    use windows_sys::Win32::Graphics::Dwm::{
        DwmSetWindowAttribute, DWMWA_WINDOW_CORNER_PREFERENCE, DWMWCP_ROUND,
    };
    use windows_sys::Win32::UI::WindowsAndMessaging::{
        FindWindowW, GetWindowLongPtrW, SetWindowLongPtrW, SetWindowPos, GWL_EXSTYLE,
        GWLP_HWNDPARENT, HWND_BOTTOM, SWP_NOACTIVATE, SWP_NOMOVE, SWP_NOSIZE, WS_EX_APPWINDOW,
        WS_EX_TOOLWINDOW,
    };

    if let Ok(hwnd_raw) = window.hwnd() {
        let hwnd = hwnd_raw.0 as HWND;
        unsafe {
            // 1. Apply Windows 11 crisp rounded corners
            let preference: u32 = DWMWCP_ROUND as u32;
            let _ = DwmSetWindowAttribute(
                hwnd,
                DWMWA_WINDOW_CORNER_PREFERENCE as u32,
                &preference as *const u32 as *const _,
                std::mem::size_of::<u32>() as u32,
            );

            // 2. Hide from Alt+Tab and Taskbar using WS_EX_TOOLWINDOW
            let ex_style = GetWindowLongPtrW(hwnd, GWL_EXSTYLE);
            let new_style = (ex_style | (WS_EX_TOOLWINDOW as isize)) & !(WS_EX_APPWINDOW as isize);
            SetWindowLongPtrW(hwnd, GWL_EXSTYLE, new_style);

            // 3. Pin to desktop layer so Win+D does not minimize the widget:
            //    Setting Progman as the owner window keeps it on the desktop layer.
            let progman_name: Vec<u16> = "Progman\0".encode_utf16().collect();
            let progman = FindWindowW(progman_name.as_ptr(), std::ptr::null());
            if !progman.is_null() {
                SetWindowLongPtrW(hwnd, GWLP_HWNDPARENT, progman as isize);
            }

            // Place at bottom of Z-order without activating
            let _ = SetWindowPos(
                hwnd,
                HWND_BOTTOM,
                0,
                0,
                0,
                0,
                SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE,
            );
        }
    }

    // Apply dark acrylic vibrancy
    let _ = window_vibrancy::apply_acrylic(window, Some((18, 18, 22, 175)));
}

#[cfg(not(target_os = "windows"))]
pub fn configure_widget_window(_window: &WebviewWindow) {}

#[cfg(target_os = "windows")]
pub fn configure_quick_add_window(window: &WebviewWindow) {
    use windows_sys::Win32::Foundation::HWND;
    use windows_sys::Win32::Graphics::Dwm::{
        DwmSetWindowAttribute, DWMWA_WINDOW_CORNER_PREFERENCE, DWMWCP_ROUND,
    };

    if let Ok(hwnd_raw) = window.hwnd() {
        let hwnd = hwnd_raw.0 as HWND;
        unsafe {
            let preference: u32 = DWMWCP_ROUND as u32;
            let _ = DwmSetWindowAttribute(
                hwnd,
                DWMWA_WINDOW_CORNER_PREFERENCE as u32,
                &preference as *const u32 as *const _,
                std::mem::size_of::<u32>() as u32,
            );
        }
    }
    let _ = window_vibrancy::apply_acrylic(window, Some((20, 20, 25, 210)));
}

#[cfg(not(target_os = "windows"))]
pub fn configure_quick_add_window(_window: &WebviewWindow) {}

pub fn position_widgets_on_primary_monitor(app: &tauri::AppHandle) {
    use tauri::{Manager, PhysicalPosition};

    if let Some(cal_win) = app.get_webview_window("widget-calendar") {
        if let Ok(Some(monitor)) = cal_win.primary_monitor() {
            let work_area = monitor.work_area();
            let scale = monitor.scale_factor();
            let margin = (24.0 * scale) as i32;
            let widget_w = (292.0 * scale) as i32;
            let cal_h = (268.0 * scale) as i32;
            let gap = (14.0 * scale) as i32;

            let x = work_area.position.x + (work_area.size.width as i32) - widget_w - margin;
            let y_cal = work_area.position.y + margin;
            let y_tasks = y_cal + cal_h + gap;

            let _ = cal_win.set_position(PhysicalPosition::new(x, y_cal));
            if let Some(tasks_win) = app.get_webview_window("widget-tasks") {
                let _ = tasks_win.set_position(PhysicalPosition::new(x, y_tasks));
            }
        }
    }
}
