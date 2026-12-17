import { jwtDecode } from 'jwt-decode';

export function useAuthorization() {

    function getUserRole() {

        const token = localStorage.getItem('token');

        if (!token) {
            return null;
        }

        try {

            const decoded = jwtDecode(token);

            if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
                return null;
            }

            return decoded.role;

        } catch (error) {

            console.error("Invalid authentication token:", error);

            return null;
        }
    }

    function isAdmin() {
        return getUserRole() === 1;
    }

    function isSupervisor() {
        return [1, 2].includes(getUserRole());
    }

    function isTechnician() {
        return [1, 2, 3].includes(getUserRole());
    }

    function requireAdmin() {

        if (!isAdmin()) {
            alert("User is not authorized.");
            return false;
        }

        return true;
    }

    function requireSupervisor() {

        if (!isSupervisor()) {
            alert("User is not authorized.");
            return false;
        }

        return true;
    }

    function requireTechnician() {

        if (!isTechnician()) {
            alert("User is not authorized.");
            return false;
        }

        return true;
    }

    return {
        getUserRole,
        isAdmin,
        isSupervisor,
        isTechnician,
        requireAdmin,
        requireSupervisor,
        requireTechnician
    };
}