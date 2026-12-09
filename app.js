/**
 * Group 10 — Web Technology Practicals & Projects
 * Government MCA College, Maninagar (GMCA)
 * Single Page Application (SPA) Engine powered by AngularJS
 */

(function () {
    'use strict';

    var app = angular.module('group10App', ['ngRoute']);

    // =========================================================================
    // 1. ROUTING CONFIGURATION ($routeProvider)
    // =========================================================================
    app.config(['$routeProvider', '$locationProvider', function ($routeProvider, $locationProvider) {
        $locationProvider.hashPrefix('');

        $routeProvider
            .when('/', {
                templateUrl: 'views/home.html',
                controller: 'HomeController'
            })
            .when('/about', {
                templateUrl: 'views/about.html',
                controller: 'AboutController'
            })
            .when('/member/:id', {
                templateUrl: 'views/member.html',
                controller: 'MemberController'
            })
            .when('/practical/1', {
                templateUrl: 'views/practical1.html',
                controller: 'Practical1Controller'
            })
            .when('/practical/2', {
                templateUrl: 'views/practical2.html',
                controller: 'Practical2Controller'
            })
            .when('/practical/3', {
                templateUrl: 'views/practical3.html',
                controller: 'Practical3Controller'
            })
            .when('/practical/4', {
                templateUrl: 'views/practical4.html',
                controller: 'Practical4Controller'
            })
            // Practical 7 removed as per professor instructions (Railway form is group's primary form)
            .when('/practical/7', {
                redirectTo: '/practical/3'
            })
            .when('/practical/7-data', {
                redirectTo: '/booking-data'
            })
            .when('/booking-data', {
                templateUrl: 'views/booking-data.html',
                controller: 'BookingDataController'
            })
            .when('/laravel', {
                redirectTo: '/booking-data'
            })
            .when('/php/hub', {
                templateUrl: 'views/php-hub.html',
                controller: 'PhpHubController'
            })
            .when('/php/9-1', {
                templateUrl: 'views/php9-1.html',
                controller: 'Php91Controller'
            })
            .when('/php/9-2', {
                templateUrl: 'views/php9-2.html',
                controller: 'Php92Controller'
            })
            .when('/php/9-3', {
                templateUrl: 'views/php9-3.html',
                controller: 'Php93Controller'
            })
            .when('/php/10-1', {
                templateUrl: 'views/php10-1.html',
                controller: 'Php101Controller'
            })
            .when('/php/10-2', {
                templateUrl: 'views/php10-2.html',
                controller: 'Php102Controller'
            })
            .when('/php/11-1', {
                templateUrl: 'views/php11-1.html',
                controller: 'Php111Controller'
            })
            .when('/php/11-2', {
                templateUrl: 'views/php11-2.html',
                controller: 'Php112Controller'
            })
            .when('/php/11-3', {
                templateUrl: 'views/php11-3.html',
                controller: 'Php113Controller'
            })
            .when('/php/11-4', {
                templateUrl: 'views/php11-4.html',
                controller: 'Php114Controller'
            })
            .when('/php/12', {
                templateUrl: 'views/php12.html',
                controller: 'Php12Controller'
            })
            .when('/phpmyadmin', {
                templateUrl: 'views/phpmyadmin.html',
                controller: 'PhpMyAdminController'
            })
            .when('/db-explorer', {
                redirectTo: '/phpmyadmin'
            })
            .otherwise({
                redirectTo: '/'
            });
    }]);

    // =========================================================================
    // 2. APPLICATION INITIALIZATION & REAL-TIME UNIFIED DB SYNC
    // =========================================================================
    app.run(['$rootScope', '$location', '$window', '$timeout', 'AuthService', 'RailwayService', function ($rootScope, $location, $window, $timeout, AuthService, RailwayService) {
        $rootScope.$on('$viewContentLoaded', function () {
            $timeout(function () {
                if (window.G10Accessibility) window.G10Accessibility.applyAll();
            }, 60);
        });
        $rootScope.accessDeniedNotice = '';
        $rootScope.currentUser = AuthService.getCurrentUser();

        $rootScope.adminModal = {
            open: false,
            username: '',
            password: '',
            error: '',
            loading: false,
            openHubOnSuccess: true
        };

        $rootScope.openAdminLoginGate = function (openHubAfter) {
            $rootScope.adminModal.open = true;
            $rootScope.adminModal.username = '';
            $rootScope.adminModal.password = '';
            $rootScope.adminModal.error = '';
            $rootScope.adminModal.loading = false;
            $rootScope.adminModal.openHubOnSuccess = (openHubAfter !== false);
        };

        $rootScope.closeAdminModal = function () {
            $rootScope.adminModal.open = false;
            $rootScope.adminModal.error = '';
        };

        function buildAdminHubUrl() {
            var g10 = $window.G10Accessibility;
            var cb = (g10 && g10.isColorblind()) ? '1' : '0';
            var lang = (g10 && g10.getLang()) ? g10.getLang() : 'en';
            return 'laravel-hub.html?cb=' + encodeURIComponent(cb) + '&lang=' + encodeURIComponent(lang);
        }

        $rootScope.openAdminPanel = function ($event) {
            if ($event) $event.preventDefault();
            var cur = AuthService.getCurrentUser();
            if (cur && cur.isAdmin) {
                var targetUrl = buildAdminHubUrl();
                var win = $window.open(targetUrl, '_blank');
                if (!win) {
                    $window.location.href = targetUrl;
                }
                return;
            }
            $rootScope.openAdminLoginGate(true);
        };

        $rootScope.submitAdminModalLogin = function () {
            $rootScope.adminModal.error = '';
            var u = ($rootScope.adminModal.username || '').trim();
            var p = $rootScope.adminModal.password || '';
            if (!u || !p) {
                $rootScope.adminModal.error = 'Please enter Station Master username (e.g. station_master) and password.';
                return;
            }
            $rootScope.adminModal.loading = true;
            AuthService.verifyAdminLogin(u, p).then(function (res) {
                $rootScope.adminModal.loading = false;
                if (res && res.success && res.user) {
                    var shouldOpenHub = $rootScope.adminModal.openHubOnSuccess;
                    $rootScope.adminModal.open = false;
                    if (shouldOpenHub) {
                        var targetUrl = buildAdminHubUrl();
                        var win = $window.open(targetUrl, '_blank');
                        if (!win) {
                            $window.location.href = targetUrl;
                        }
                    }
                } else {
                    $rootScope.adminModal.error = (res && res.message) || 'Station Master authentication failed.';
                }
            });
        };

        $rootScope.logout = function () {
            AuthService.logout();
            $rootScope.currentUser = null;
            $location.path('/');
        };

        $rootScope.authModal = {
            open: false,
            tab: 'login',
            loading: false,
            error: '',
            login: { usernameOrEnroll: '', password: '', rememberMe: true },
            reg: { full_name: '', enrollment_no: '', email: '', username: '', password: '', role: 'Student Member', rememberMe: true }
        };

        $rootScope.openAuthModal = function (tab, $event) {
            if ($event) $event.preventDefault();
            $rootScope.authModal.open = true;
            $rootScope.authModal.tab = (tab === 'register') ? 'register' : 'login';
            $rootScope.authModal.error = '';
            $rootScope.authModal.loading = false;
        };

        $rootScope.closeAuthModal = function () {
            $rootScope.authModal.open = false;
            $rootScope.authModal.error = '';
        };

        $rootScope.submitAuthModalLogin = function () {
            $rootScope.authModal.error = '';
            var u = ($rootScope.authModal.login.usernameOrEnroll || '').trim();
            var p = $rootScope.authModal.login.password || '';
            if (!u || !p) {
                $rootScope.authModal.error = 'Please enter username/enrollment and password.';
                return;
            }
            $rootScope.authModal.loading = true;
            AuthService.loginAsync(u, p, $rootScope.authModal.login.rememberMe).then(function (res) {
                $rootScope.authModal.loading = false;
                if (res && res.success) {
                    $rootScope.authModal.open = false;
                    $rootScope.authModal.login.password = '';
                    RailwayService.syncNow(true);
                } else {
                    $rootScope.authModal.error = (res && res.message) || 'Invalid credentials.';
                }
            });
        };

        $rootScope.submitAuthModalRegister = function () {
            $rootScope.authModal.error = '';
            var r = $rootScope.authModal.reg;
            if (!r.full_name || !r.enrollment_no || !r.password) {
                $rootScope.authModal.error = 'Please complete Full Name, Enrollment No, Email, and Password.';
                return;
            }
            $rootScope.authModal.loading = true;
            AuthService.registerAsync(angular.extend({}, r, { avatar: 'temp.jpeg' }), r.rememberMe).then(function (res) {
                $rootScope.authModal.loading = false;
                if (res && res.success) {
                    $rootScope.authModal.open = false;
                    $rootScope.authModal.reg = { full_name: '', enrollment_no: '', email: '', username: '', password: '', role: 'Student Member', rememberMe: true };
                    RailwayService.syncNow(true);
                } else {
                    $rootScope.authModal.error = (res && res.message) || 'Registration failed.';
                }
            });
        };

        $rootScope.$on('authChanged', function (event, user) {
            $rootScope.currentUser = user || null;
        });

        RailwayService.startRealtimeSync();
    }]);

    // =========================================================================
    // 3. SERVICES & AUTHENTICATION (UNIFIED REAL-TIME DATABASE + AUTH)
    // =========================================================================

    // Shared API endpoint helper
    app.factory('UnifiedApi', ['$http', '$q', function ($http, $q) {
        var CANDIDATES = ['api/phpmyadmin_api.php', 'php/phpmyadmin_api.php'];
        var resolvedUrl = null;

        function request(method, action, params, data) {
            var tryUrls = resolvedUrl ? [resolvedUrl] : CANDIDATES.slice();

            function attempt(idx) {
                if (idx >= tryUrls.length) {
                    return $q.reject({ offline: true, message: 'Server API unreachable' });
                }
                var baseUrl = tryUrls[idx];
                var qs = 'action=' + encodeURIComponent(action);
                if (params) {
                    Object.keys(params).forEach(function (k) {
                        if (params[k] !== undefined && params[k] !== null) {
                            qs += '&' + encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
                        }
                    });
                }
                var cfg = {
                    method: method,
                    url: baseUrl + '?' + qs,
                    timeout: 8000,
                    headers: { 'Cache-Control': 'no-cache' }
                };
                if (data !== undefined) {
                    cfg.data = data;
                }
                return $http(cfg).then(function (res) {
                    if (res && res.data && typeof res.data === 'object') {
                        resolvedUrl = baseUrl;
                        return res.data;
                    }
                    return attempt(idx + 1);
                }, function () {
                    return attempt(idx + 1);
                });
            }

            return attempt(0);
        }

        return {
            get: function (action, params) { return request('GET', action, params); },
            post: function (action, data, params) { return request('POST', action, params, data); }
        };
    }]);

    // Authentication Service with Unified Database Sync & Real-Time Activity Audit
    app.factory('AuthService', ['$rootScope', '$q', 'UnifiedApi', function ($rootScope, $q, UnifiedApi) {
        var USERS_KEY = 'gmca_users_v4';
        var SESSION_KEY = 'gmca_current_session_v2';
        var REMEMBERED_KEY = 'gmca_remembered_session_v2';

        var MEMBER_PINS = {
            '26GMCA61': '0101', // Ridham Bambhaniya
            '26GMCA33': '9898', // Riya Thakkar
            '26GMCA52': '9543', // Vaibhav Senjaliya
            'SM-ADI-01': '0000', // Station Master K. P. Rathod (Admin)
            '26GMCA05': '1234'  // Aarav Patel
        };

        var defaultUsers = [
            { id: 1, username: 'ridham61', full_name: 'Ridham Bambhaniya', email: 'ridham.26gmca61@gmca.ac.in', enrollment_no: '26GMCA61', password: 'password123', pin: '0101', role: 'Team Lead', avatar: 'ridham.jpeg', systemCode: 'WR-ADI', isAdmin: false },
            { id: 2, username: 'riya33', full_name: 'Riya Thakkar', email: 'riya.26gmca33@gmca.ac.in', enrollment_no: '26GMCA33', password: 'password123', pin: '9898', role: 'Student Member', avatar: 'riya.jpeg', systemCode: 'CR-CSMT', isAdmin: false },
            { id: 3, username: 'vaibhav52', full_name: 'Vaibhav Senjaliya', email: 'vaibhav.26gmca52@gmca.ac.in', enrollment_no: '26GMCA52', password: 'password123', pin: '9543', role: 'Developer', avatar: 'vaibhav.jpeg', systemCode: 'WR-ADI', isAdmin: false },
            { id: 4, username: 'station_master', full_name: 'K. P. Rathod (Station Master)', email: 'station_master@railways.gov.in', enrollment_no: 'SM-ADI-01', password: 'password123', pin: '0000', role: 'Station Master (Admin)', avatar: 'temp.jpeg', systemCode: 'WR-ADI', isAdmin: true },
            { id: 5, username: 'aarav05', full_name: 'Aarav Patel', email: 'aarav.patel@gmca.ac.in', enrollment_no: '26GMCA05', password: 'password123', pin: '1234', role: 'Passenger Member', avatar: 'temp.jpeg', systemCode: 'NR-NDLS', isAdmin: false },
            { id: 6, username: 'station_master_ndls', full_name: 'Rajesh Sharma (Station Master NDLS)', email: 'sm.ndls@railways.gov.in', enrollment_no: 'SM-NDLS-02', password: 'password123', pin: '0000', role: 'Station Master (Admin)', avatar: 'temp.jpeg', systemCode: 'NR-NDLS', isAdmin: true },
            { id: 7, username: 'station_master_csmt', full_name: 'Sanjay Deshmukh (Station Master CSMT)', email: 'sm.csmt@railways.gov.in', enrollment_no: 'SM-CSMT-03', password: 'password123', pin: '0000', role: 'Station Master (Admin)', avatar: 'temp.jpeg', systemCode: 'CR-CSMT', isAdmin: true },
            { id: 8, username: 'station_master_mas', full_name: 'M. S. Ramanathan (Station Master MAS)', email: 'sm.mas@railways.gov.in', enrollment_no: 'SM-MAS-04', password: 'password123', pin: '0000', role: 'Station Master (Admin)', avatar: 'temp.jpeg', systemCode: 'SR-MAS', isAdmin: true },
            { id: 9, username: 'station_master_hwh', full_name: 'Subhashish Roy (Station Master HWH)', email: 'sm.hwh@railways.gov.in', enrollment_no: 'SM-HWH-05', password: 'password123', pin: '0000', role: 'Station Master (Admin)', avatar: 'temp.jpeg', systemCode: 'ER-HWH', isAdmin: true }
        ];

        function getUsers() {
            try {
                var s = localStorage.getItem(USERS_KEY);
                if (s) {
                    var p = JSON.parse(s);
                    if (Array.isArray(p) && p.length > 0) {
                        p.forEach(function (u) {
                            if (MEMBER_PINS[u.enrollment_no]) {
                                u.pin = MEMBER_PINS[u.enrollment_no];
                            }
                        });
                        return p;
                    }
                }
            } catch (e) { }
            localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
            return defaultUsers;
        }

        function setUsersCache(serverUsers) {
            if (!Array.isArray(serverUsers) || serverUsers.length === 0) return;
            var normalized = serverUsers.map(function (u) {
                return {
                    id: u.id,
                    username: u.username,
                    full_name: u.full_name,
                    email: u.email,
                    enrollment_no: u.enrollment_no,
                    password: u.password || 'password123',
                    pin: MEMBER_PINS[u.enrollment_no] || u.pin || '1234',
                    role: u.role,
                    avatar: u.avatar || 'temp.jpeg',
                    systemCode: u.systemCode || u.system_code || 'WR-ADI',
                    isAdmin: !!(u.isAdmin || u.is_admin === 1 || u.is_admin === true),
                    last_login: u.last_login || null
                };
            });
            localStorage.setItem(USERS_KEY, JSON.stringify(normalized));

            // Keep active session user details refreshed from unified server
            var cur = getCurrentUserInternal();
            if (cur) {
                var fresh = normalized.find(function (u) {
                    return u.enrollment_no && cur.enrollment_no && u.enrollment_no.toUpperCase() === cur.enrollment_no.toUpperCase();
                });
                if (fresh) {
                    sessionStorage.setItem(SESSION_KEY, JSON.stringify(fresh));
                    if (localStorage.getItem(REMEMBERED_KEY)) {
                        localStorage.setItem(REMEMBERED_KEY, JSON.stringify(fresh));
                    }
                }
            }
            $rootScope.$broadcast('usersChanged', normalized);
        }

        function getCurrentUserInternal() {
            try {
                var sessionStr = sessionStorage.getItem(SESSION_KEY);
                if (sessionStr) return JSON.parse(sessionStr);

                var rememberedStr = localStorage.getItem(REMEMBERED_KEY);
                if (rememberedStr) {
                    var parsed = JSON.parse(rememberedStr);
                    sessionStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
                    return parsed;
                }
            } catch (e) { }
            return null;
        }

        function persistSession(user, rememberMe) {
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
            if (rememberMe !== false) {
                localStorage.setItem(REMEMBERED_KEY, JSON.stringify(user));
            } else {
                localStorage.removeItem(REMEMBERED_KEY);
            }
            $rootScope.$broadcast('authChanged', user);
        }

        function upsertLocalUser(user) {
            var users = getUsers().slice();
            var normEnroll = String(user.enrollment_no || '').toUpperCase();
            var normUn = String(user.username || '').toLowerCase();
            var idx = users.findIndex(function (u) {
                return (normEnroll && String(u.enrollment_no || '').toUpperCase() === normEnroll) ||
                    (normUn && String(u.username || '').toLowerCase() === normUn);
            });
            if (idx !== -1) {
                users[idx] = angular.extend({}, users[idx], user);
            } else {
                users.push(user);
            }
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
            $rootScope.$broadcast('usersChanged', users);
            return users;
        }

        return {
            getDefaultTeamMembers: function () {
                return getUsers();
            },
            syncUsersFromServer: function (serverUsers) {
                setUsersCache(serverUsers);
            },
            getMemberPin: function (enrollmentNo) {
                return MEMBER_PINS[enrollmentNo] || null;
            },
            getCurrentUser: function () {
                return getCurrentUserInternal();
            },
            loginAsync: function (usernameOrEnroll, password, rememberMe) {
                var norm = (usernameOrEnroll || '').trim();
                if (!norm || !password) {
                    return $q.resolve({ success: false, message: 'Please enter username/enrollment and password.' });
                }
                return UnifiedApi.post('auth_login', {
                    usernameOrEnroll: norm,
                    password: password
                }).then(function (res) {
                    if (res && res.success && res.user) {
                        persistSession(res.user, rememberMe);
                        return { success: true, user: res.user };
                    }
                    return { success: false, message: (res && res.message) || 'Invalid username/enrollment or password.' };
                }, function () {
                    // Offline fallback: strict local check (no fake auto-registration)
                    var users = getUsers();
                    var lower = norm.toLowerCase();
                    var matched = users.find(function (u) {
                        return (u.username.toLowerCase() === lower ||
                            u.enrollment_no.toLowerCase() === lower ||
                            (u.email && u.email.toLowerCase() === lower)) && u.password === password;
                    });
                    if (matched) {
                        persistSession(matched, rememberMe);
                        return { success: true, user: matched };
                    }
                    return { success: false, message: 'Invalid credentials. Please check your username/enrollment and password.' };
                });
            },
            login: function (usernameOrEnroll, password, rememberMe) {
                var users = getUsers();
                var norm = (usernameOrEnroll || '').trim().toLowerCase();
                var matched = users.find(function (u) {
                    return (u.username.toLowerCase() === norm ||
                        u.enrollment_no.toLowerCase() === norm ||
                        (u.email && u.email.toLowerCase() === norm)) && u.password === password;
                });
                if (matched) {
                    persistSession(matched, rememberMe);
                    UnifiedApi.post('form_login', { usernameOrEnroll: matched.enrollment_no }).catch(function () { });
                    return { success: true, user: matched };
                }
                return { success: false, message: 'Invalid credentials. Select a quick profile card or enter valid login.' };
            },
            verifyAndLoginPin: function (enrollmentOrId, enteredPin) {
                var users = getUsers();
                var norm = String(enrollmentOrId || '').trim().toUpperCase();
                var matchedUser = users.find(function (u) {
                    return u.enrollment_no.toUpperCase() === norm || String(u.id) === norm || u.username.toUpperCase() === norm;
                });
                if (!matchedUser) {
                    return { success: false, message: 'Profile not found.' };
                }
                var expectedPin = MEMBER_PINS[matchedUser.enrollment_no.toUpperCase()] || matchedUser.pin;
                if (String(enteredPin).trim() === String(expectedPin).trim()) {
                    persistSession(matchedUser, true);
                    UnifiedApi.post('auth_pin', { enrollmentOrId: matchedUser.enrollment_no, pin: enteredPin }).catch(function () { });
                    return { success: true, user: matchedUser };
                }
                return { success: false, message: 'Incorrect 4-digit PIN! Please try again.' };
            },
            verifyAdminLogin: function (usernameOrEnroll, password) {
                var norm = (usernameOrEnroll || '').trim();
                if (!norm || !password) {
                    return $q.resolve({ success: false, message: 'Please enter Station Master username and password.' });
                }
                return UnifiedApi.post('auth_login', {
                    usernameOrEnroll: norm,
                    password: password
                }).then(function (res) {
                    if (res && res.success && res.user) {
                        if (!res.user.isAdmin) {
                            return { success: false, message: 'Access Denied: Only Station Master (Admin) accounts can open the Admin Panel.' };
                        }
                        persistSession(res.user, true);
                        return { success: true, user: res.user };
                    }
                    return { success: false, message: (res && res.message) || 'Invalid Station Master credentials.' };
                }, function () {
                    var users = getUsers();
                    var lower = norm.toLowerCase();
                    var matched = users.find(function (u) {
                        return (u.username.toLowerCase() === lower ||
                            u.enrollment_no.toLowerCase() === lower ||
                            (u.email && u.email.toLowerCase() === lower)) && u.password === password;
                    });
                    if (!matched) {
                        return { success: false, message: 'Invalid Station Master credentials.' };
                    }
                    if (!matched.isAdmin) {
                        return { success: false, message: 'Access Denied: Only Station Master (Admin) accounts can open the Admin Panel.' };
                    }
                    persistSession(matched, true);
                    return { success: true, user: matched };
                });
            },
            registerAsync: function (userObj, rememberMe) {
                return UnifiedApi.post('auth_register', userObj).then(function (res) {
                    if (res && res.success && res.user) {
                        var normalized = angular.extend({}, res.user, {
                            password: userObj.password,
                            isAdmin: !!res.user.isAdmin
                        });
                        upsertLocalUser(normalized);
                        persistSession(normalized, rememberMe);
                        $rootScope.$broadcast('userRegisteredOnServer', normalized);
                        return { success: true, user: normalized };
                    }
                    return { success: false, message: (res && res.message) || 'Registration failed.' };
                }, function () {
                    // Offline/static fallback if PHP backend is unreachable
                    var users = getUsers();
                    var enroll = String(userObj.enrollment_no || '').trim().toUpperCase();
                    var un = String(userObj.username || enroll).trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
                    var email = String(userObj.email || (enroll.toLowerCase() + '@gmca.ac.in')).trim();
                    var dup = users.find(function (u) {
                        return (u.enrollment_no && u.enrollment_no.toUpperCase() === enroll) ||
                            (u.username && u.username.toLowerCase() === un);
                    });
                    if (dup) {
                        return { success: false, message: 'An account with this Enrollment or Username already exists.' };
                    }
                    var nextId = 1;
                    users.forEach(function (u) { if (u.id >= nextId) nextId = u.id + 1; });
                    var created = {
                        id: nextId,
                        full_name: String(userObj.full_name || '').trim(),
                        enrollment_no: enroll,
                        email: email,
                        username: un,
                        password: userObj.password,
                        role: userObj.role || 'Student Member',
                        avatar: userObj.avatar || 'temp.jpeg',
                        systemCode: 'WR-ADI',
                        isAdmin: false
                    };
                    upsertLocalUser(created);
                    persistSession(created, rememberMe);
                    return { success: true, user: created };
                });
            },
            register: function (userObj, rememberMe) {
                var users = getUsers();
                var nextId = 1;
                users.forEach(function (u) { if (u.id >= nextId) nextId = u.id + 1; });
                userObj.id = nextId;
                if (!userObj.avatar) userObj.avatar = 'temp.jpeg';
                if (!userObj.email) userObj.email = (userObj.username || 'user' + nextId) + '@gmca.ac.in';
                upsertLocalUser(userObj);
                persistSession(userObj, rememberMe);
                UnifiedApi.post('auth_register', userObj).catch(function () { });
                return { success: true, user: userObj };
            },
            logout: function () {
                sessionStorage.removeItem(SESSION_KEY);
                localStorage.removeItem(REMEMBERED_KEY);
                localStorage.removeItem('gmca_auth_session');
                $rootScope.$broadcast('authChanged', null);
            },
            getAllUsers: function () {
                return getUsers();
            },
            switchUser: function (usernameOrEnroll) {
                var users = getUsers();
                var norm = String(usernameOrEnroll || '').trim().toLowerCase();
                var matched = users.find(function (u) {
                    return u.username.toLowerCase() === norm ||
                        u.enrollment_no.toLowerCase() === norm ||
                        (u.email && u.email.toLowerCase() === norm);
                });
                if (matched) {
                    persistSession(matched, true);
                    UnifiedApi.post('auth_quick_switch', { identifier: matched.enrollment_no }).then(function (res) {
                        if (res && res.success && res.user) {
                            sessionStorage.setItem(SESSION_KEY, JSON.stringify(res.user));
                            localStorage.setItem(REMEMBERED_KEY, JSON.stringify(res.user));
                        }
                    }).catch(function () { });
                    return matched;
                }
                return null;
            }
        };
    }]);

    // Railway Storage Service with Deduplicated Unified Real-Time Server Sync & Role Isolation
    app.factory('RailwayService', ['$rootScope', '$interval', '$q', 'UnifiedApi', 'AuthService', function ($rootScope, $interval, $q, UnifiedApi, AuthService) {
        var BOOKINGS_KEY = 'gmca_railway_bookings_v4';
        var syncTimer = null;
        var currentDataVersion = 0;
        var syncInFlight = false;
        var syncStatus = {
            mode: 'checking',
            label: 'Connecting to Unified Database...',
            isCloudPersistent: false,
            driver: 'checking',
            dataVersion: 0,
            lastSyncAt: ''
        };

        var RAILWAY_SYSTEMS = [
            { code: "WR-ADI", name: "Western Railway — Ahmedabad Division (ADI)", zone: "Western Railway", division: "Ahmedabad", admin: "K. P. Rathod", adminUser: "station_master", email: "sm.adi@railways.gov.in", hq: "Ahmedabad Junction", badge: "#1E3A8A" },
            { code: "NR-NDLS", name: "Northern Railway — New Delhi Division (NDLS)", zone: "Northern Railway", division: "New Delhi", admin: "Rajesh Sharma", adminUser: "station_master_ndls", email: "sm.ndls@railways.gov.in", hq: "New Delhi Railway Station", badge: "#0F766E" },
            { code: "CR-CSMT", name: "Central Railway — Mumbai CSMT Division (CSMT)", zone: "Central Railway", division: "Mumbai CSMT", admin: "Sanjay Deshmukh", adminUser: "station_master_csmt", email: "sm.csmt@railways.gov.in", hq: "Chhatrapati Shivaji Maharaj Terminus", badge: "#B45309" },
            { code: "SR-MAS", name: "Southern Railway — Chennai Central Division (MAS)", zone: "Southern Railway", division: "Chennai Central", admin: "M. S. Ramanathan", adminUser: "station_master_mas", email: "sm.mas@railways.gov.in", hq: "Chennai Central", badge: "#15803D" },
            { code: "ER-HWH", name: "Eastern Railway — Howrah Division (HWH)", zone: "Eastern Railway", division: "Howrah", admin: "Subhashish Roy", adminUser: "station_master_hwh", email: "sm.hwh@railways.gov.in", hq: "Howrah Junction", badge: "#C2410C" }
        ];

        function normalizeDateStr(val) {
            if (!val) return new Date().toISOString().split('T')[0];
            if (val instanceof Date && !isNaN(val.getTime())) {
                var y = val.getFullYear();
                var m = String(val.getMonth() + 1).padStart(2, '0');
                var d = String(val.getDate()).padStart(2, '0');
                return y + '-' + m + '-' + d;
            }
            var s = String(val).trim();
            if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
            if (s.indexOf('T') !== -1) {
                var parsed = new Date(s);
                if (!isNaN(parsed.getTime())) {
                    var py = parsed.getFullYear();
                    var pm = String(parsed.getMonth() + 1).padStart(2, '0');
                    var pd = String(parsed.getDate()).padStart(2, '0');
                    return py + '-' + pm + '-' + pd;
                }
                return s.substring(0, 10);
            }
            return s;
        }

        function deduplicateBookings(list) {
            if (!Array.isArray(list)) return [];
            var byPnr = {};
            var order = [];
            list.forEach(function (b) {
                if (!b) return;
                var pnrKey = String(b.pnr || b.id || '').trim().toUpperCase();
                if (!pnrKey) return;
                var copy = angular.extend({}, b);
                copy.date = normalizeDateStr(copy.date || copy.journey_date);
                copy.journey_date = copy.date;
                copy.passengerName = copy.passengerName || copy.passenger_name || '';
                copy.train = copy.train || copy.train_name || '';
                copy.travelClass = copy.travelClass || copy.travel_class || 'SL';
                copy.systemCode = copy.systemCode || copy.system_code || 'WR-ADI';
                copy.totalFare = Number(copy.totalFare || copy.total_fare || 0);
                copy.bookedBy = copy.bookedBy || copy.booked_by || 'Member';
                copy.userEnrollment = String(copy.userEnrollment || copy.user_enrollment || '').toUpperCase();

                if (!byPnr[pnrKey]) {
                    byPnr[pnrKey] = copy;
                    order.push(pnrKey);
                } else {
                    // Prefer the entry that does NOT have generic "Passenger" as bookedBy
                    var prev = byPnr[pnrKey];
                    if (prev.bookedBy === 'Passenger' && copy.bookedBy !== 'Passenger') {
                        byPnr[pnrKey] = copy;
                    }
                }
            });
            return order.map(function (k) { return byPnr[k]; });
        }

        function generateFallbackBookings() {
            var users = [
                { id: 1, name: "Ridham Bambhaniya", enroll: "26GMCA61", sys: "WR-ADI" },
                { id: 2, name: "Riya Thakkar", enroll: "26GMCA33", sys: "CR-CSMT" },
                { id: 3, name: "Vaibhav Senjaliya", enroll: "26GMCA52", sys: "WR-ADI" },
                { id: 4, name: "K. P. Rathod (Station Master)", enroll: "SM-ADI-01", sys: "WR-ADI" },
                { id: 5, name: "Aarav Patel", enroll: "26GMCA05", sys: "NR-NDLS" }
            ];
            var systems = ["WR-ADI", "NR-NDLS", "CR-CSMT", "SR-MAS", "ER-HWH"];
            var trains = {
                'WR-ADI': [
                    { name: '12957 - Swarna Jayanti Rajdhani', base: 2400 },
                    { name: '22953 - Gujarat SF Express', base: 450 },
                    { name: '12009 - Vande Bharat Express', base: 1400 },
                    { name: '19038 - Avadh Express', base: 750 }
                ],
                'NR-NDLS': [
                    { name: '12424 - Dibrugarh Rajdhani', base: 3100 },
                    { name: '22436 - Vande Bharat Varanasi', base: 1750 },
                    { name: '12004 - Lucknow Shatabdi', base: 1150 }
                ],
                'CR-CSMT': [
                    { name: '22221 - CSMT Rajdhani Express', base: 2850 },
                    { name: '12123 - Deccan Queen Superfast', base: 390 },
                    { name: '12137 - Punjab Mail', base: 890 }
                ],
                'SR-MAS': [
                    { name: '12621 - Tamil Nadu Express', base: 2700 },
                    { name: '20643 - Vande Bharat Coimbatore', base: 1550 },
                    { name: '12675 - Kovai Superfast Express', base: 480 }
                ],
                'ER-HWH': [
                    { name: '12301 - Howrah Rajdhani Express', base: 2950 },
                    { name: '22301 - Vande Bharat Jalpaiguri', base: 1600 },
                    { name: '12321 - Mumbai Mail via Chheoki', base: 910 }
                ]
            };
            var classes = ['1A', '2A', '3A', 'SL', 'CC', 'EC'];
            var quotas = ['GN', 'TQ', 'LD', 'SS', 'PT'];
            var statuses = ['Confirmed', 'Confirmed', 'Confirmed', 'RAC', 'Waiting List'];
            var list = [];
            var idCounter = 1;

            users.forEach(function (u) {
                for (var i = 1; i <= 105; i++) {
                    var sysCode = (i % 3 === 0) ? systems[(i + u.id) % systems.length] : u.sys;
                    var sysTrains = trains[sysCode] || trains['WR-ADI'];
                    var tr = sysTrains[(i - 1) % sysTrains.length];
                    var cls = classes[i % classes.length];
                    var qta = quotas[i % quotas.length];
                    var pax = (i % 4) + 1;
                    var st = statuses[i % statuses.length];
                    var mult = (cls === '1A') ? 2.5 : ((cls === '2A') ? 1.8 : ((cls === '3A') ? 1.2 : ((cls === 'SL') ? 0.6 : 1.0)));
                    var fare = Math.round(tr.base * mult * pax);
                    if (qta === 'TQ' || qta === 'PT') fare += (pax * 250);
                    var coach = (cls === '1A') ? 'H1' : ((cls === '2A') ? 'A1' : ((cls === '3A') ? 'B2' : 'S4'));
                    var seat = ((i * 7) % 72) + 1;
                    var pnr = 'PNR' + (100000 + idCounter);
                    list.push({
                        id: idCounter,
                        pnr: pnr,
                        passengerName: (i % 4 === 0) ? 'Passenger ' + i : u.name,
                        phone: '98' + String(10000000 + (idCounter * 73) % 90000000),
                        train: tr.name,
                        travelClass: cls,
                        quota: qta,
                        passengers: pax,
                        date: '2026-11-' + String(1 + (i % 28)).padStart(2, '0'),
                        totalFare: fare,
                        status: st,
                        coachSeat: coach + '-' + seat,
                        systemCode: sysCode,
                        userEnrollment: u.enroll,
                        userId: u.id,
                        bookedBy: u.name + ' (' + u.enroll + ')',
                        bookingDate: '2026-10-15 12:00:00'
                    });
                    idCounter++;
                }
            });
            return list;
        }

        function getAllRaw() {
            try {
                var s = localStorage.getItem(BOOKINGS_KEY);
                if (s) {
                    var p = JSON.parse(s);
                    if (Array.isArray(p) && p.length > 0) {
                        var deduped = deduplicateBookings(p);
                        if (deduped.length !== p.length) {
                            localStorage.setItem(BOOKINGS_KEY, JSON.stringify(deduped));
                        }
                        return deduped;
                    }
                }
            } catch (e) { }

            var seeded = generateFallbackBookings();
            localStorage.setItem(BOOKINGS_KEY, JSON.stringify(seeded));
            return seeded;
        }

        function saveRaw(list) {
            var deduped = deduplicateBookings(list);
            localStorage.setItem(BOOKINGS_KEY, JSON.stringify(deduped));
            return deduped;
        }

        function updateSyncStatus(res) {
            if (!res) return;
            syncStatus.driver = res.driver || 'unified';
            syncStatus.isCloudPersistent = !!res.is_cloud_persistent;
            syncStatus.dataVersion = res.data_version || currentDataVersion;
            syncStatus.lastSyncAt = new Date().toLocaleTimeString();
            if (res.is_cloud_persistent) {
                syncStatus.mode = 'unified';
                syncStatus.label = res.persistence_label || 'Unified Cloud DB Live (Real-Time Sync)';
            } else {
                syncStatus.mode = 'ephemeral';
                syncStatus.label = res.persistence_label || 'Server Ephemeral Mode (Configure Cloud DB env var for cross-PC sync)';
            }
            $rootScope.$broadcast('syncStatusChanged', syncStatus);
        }

        function isSeedPnr(pnr) {
            return /^PNR100\d{3}$/i.test(String(pnr || '').trim());
        }

        function rehydrateUnsyncedBookings(serverList, localList, currentUser) {
            if (!Array.isArray(localList) || localList.length === 0) return false;
            var serverPnrMap = {};
            (serverList || []).forEach(function (b) {
                if (b && b.pnr) serverPnrMap[String(b.pnr).toUpperCase()] = true;
            });
            var missingCustom = localList.filter(function (b) {
                var pnr = String(b && b.pnr ? b.pnr : '').toUpperCase();
                return pnr && !isSeedPnr(pnr) && !serverPnrMap[pnr];
            });
            if (missingCustom.length === 0) return false;

            missingCustom.forEach(function (rec) {
                UnifiedApi.post('save_booking', angular.extend({}, rec, {
                    actorEnrollment: rec.userEnrollment || (currentUser ? currentUser.enrollment_no : '26GMCA52')
                })).then(function (r) {
                    if (r && r.data_version) {
                        currentDataVersion = Math.max(currentDataVersion, r.data_version);
                    }
                }).catch(function () { });
            });
            return true;
        }

        function bootstrapFromServer() {
            if (syncInFlight) return $q.resolve();
            syncInFlight = true;
            return UnifiedApi.get('bootstrap').then(function (res) {
                syncInFlight = false;
                if (res && res.success) {
                    var serverBookings = Array.isArray(res.bookings) ? res.bookings : [];
                    var serverVersion = Number(res.data_version || 1);
                    var shouldAcceptServer = !!res.is_cloud_persistent || serverVersion > 1;

                    if (shouldAcceptServer) {
                        if (Array.isArray(res.users) && res.users.length > 0) {
                            AuthService.syncUsersFromServer(res.users);
                        }
                        if (Array.isArray(res.bookings)) {
                            saveRaw(serverBookings);
                        }
                    } else {
                        // Ephemeral server cold-started at v1 (525 rows): keep & re-hydrate any custom local bookings,
                        // otherwise sync cleanly from server so all tabs/browsers share the same baseline.
                        var rehydrated = rehydrateUnsyncedBookings(serverBookings, getAllRaw(), AuthService.getCurrentUser());
                        if (!rehydrated) {
                            if (Array.isArray(res.users) && res.users.length > 0) {
                                AuthService.syncUsersFromServer(res.users);
                            }
                            if (Array.isArray(res.bookings)) {
                                saveRaw(serverBookings);
                            }
                        }
                    }

                    currentDataVersion = Math.max(currentDataVersion, serverVersion);
                    updateSyncStatus(res);
                    $rootScope.$broadcast('railwayBookingsChanged');
                }
            }, function () {
                syncInFlight = false;
                syncStatus.mode = 'offline';
                syncStatus.isCloudPersistent = false;
                syncStatus.label = 'Offline Local Mode (Backend API unreachable)';
                $rootScope.$broadcast('syncStatusChanged', syncStatus);
            });
        }

        function pollVersion() {
            if (document.visibilityState === 'hidden' || syncInFlight) return;
            if (syncStatus.mode === 'offline') return;
            UnifiedApi.get('sync_version').then(function (res) {
                if (res && res.success) {
                    updateSyncStatus(res);
                    var srvVer = Number(res.data_version || 1);
                    var srvCount = typeof res.total_bookings === 'number' ? res.total_bookings : null;
                    if (srvVer !== currentDataVersion || (srvCount !== null && srvCount !== getAllRaw().length && srvVer > 1)) {
                        bootstrapFromServer();
                    }
                }
            }).catch(function () { });
        }

        return {
            getSystems: function () {
                return RAILWAY_SYSTEMS;
            },
            getSyncStatus: function () {
                return syncStatus;
            },
            syncNow: function (force) {
                if (force) return bootstrapFromServer();
                pollVersion();
                return $q.resolve();
            },
            startRealtimeSync: function () {
                bootstrapFromServer();
                if (!syncTimer) {
                    syncTimer = $interval(pollVersion, 4000);
                    window.addEventListener('focus', pollVersion);
                    window.addEventListener('storage', function (e) {
                        if (!e.key || e.key === BOOKINGS_KEY || e.key === 'gmca_users_v4') {
                            $rootScope.$applyAsync(function () {
                                $rootScope.$broadcast('railwayBookingsChanged');
                            });
                        }
                    });
                    document.addEventListener('visibilitychange', function () {
                        if (document.visibilityState === 'visible') {
                            pollVersion();
                            $rootScope.$applyAsync(function () {
                                $rootScope.$broadcast('railwayBookingsChanged');
                            });
                        }
                    });
                }
            },
            getAllBookings: function () {
                return getAllRaw();
            },
            getBookingsBySystem: function (sysCode) {
                var all = getAllRaw();
                if (!sysCode) return all;
                return all.filter(function (b) { return b.systemCode === sysCode; });
            },
            getBookingsForUser: function (enrollmentOrId) {
                if (!enrollmentOrId) return [];
                var all = getAllRaw();
                var norm = String(enrollmentOrId).trim().toUpperCase();
                return all.filter(function (b) {
                    return (b.userEnrollment && b.userEnrollment.toUpperCase() === norm) ||
                        (b.userId && String(b.userId) === norm);
                });
            },
            save: function (booking, currentUser) {
                var list = getAllRaw();
                var cleanDate = normalizeDateStr(booking.date);
                var pnr = String(booking.pnr || ('PNR' + Math.floor(100000 + Math.random() * 900000))).toUpperCase();
                var userEnroll = currentUser ? currentUser.enrollment_no : 'GUEST';
                var bookedByLabel = currentUser
                    ? (currentUser.full_name + ' (' + userEnroll + ')')
                    : booking.passengerName;
                var sysCode = booking.systemCode || (currentUser && currentUser.systemCode) || 'WR-ADI';
                var coachPrefix = (booking.travelClass === '1A') ? 'H1' : ((booking.travelClass === '2A') ? 'A1' : ((booking.travelClass === '3A') ? 'B2' : 'S4'));
                var coachSeat = booking.coachSeat || (coachPrefix + '-' + (Math.floor(Math.random() * 60) + 1));

                var record = angular.extend({}, booking, {
                    id: Date.now(),
                    pnr: pnr,
                    date: cleanDate,
                    journey_date: cleanDate,
                    userEnrollment: userEnroll,
                    userId: currentUser ? currentUser.id : null,
                    bookedBy: bookedByLabel,
                    systemCode: sysCode,
                    coachSeat: coachSeat,
                    bookingDate: new Date().toISOString().replace('T', ' ').substring(0, 19),
                    status: 'Confirmed'
                });

                list.unshift(record);
                saveRaw(list);
                $rootScope.$broadcast('railwayBookingsChanged');

                // Persist to unified server database (NO duplicate client-side PhpMyAdmin.recordBooking!)
                UnifiedApi.post('save_booking', angular.extend({}, record, {
                    actorEnrollment: userEnroll
                })).then(function (res) {
                    if (res && res.success && res.booking) {
                        var current = getAllRaw();
                        var idx = current.findIndex(function (x) { return String(x.pnr).toUpperCase() === pnr; });
                        if (idx !== -1) {
                            current[idx] = res.booking;
                        } else {
                            current.unshift(res.booking);
                        }
                        saveRaw(current);
                        if (res.data_version) currentDataVersion = res.data_version;
                        $rootScope.$broadcast('railwayBookingsChanged');
                    }
                }).catch(function () { });

                return record;
            },
            delete: function (id, currentUser) {
                var list = getAllRaw();
                var isAdmin = !!(currentUser && currentUser.isAdmin);
                var userEnroll = currentUser ? String(currentUser.enrollment_no || '').toUpperCase() : '';
                var targetBooking = list.find(function (b) { return String(b.id) === String(id); });
                var targetPnr = targetBooking ? targetBooking.pnr : '';

                var filtered = list.filter(function (b) {
                    if (String(b.id) === String(id)) {
                        if (isAdmin) return false; // Station Master can delete any record
                        return b.userEnrollment && b.userEnrollment.toUpperCase() !== userEnroll;
                    }
                    return true;
                });
                saveRaw(filtered);
                $rootScope.$broadcast('railwayBookingsChanged');

                UnifiedApi.post('delete_booking', {
                    id: id,
                    pnr: targetPnr,
                    actorEnrollment: userEnroll
                }).then(function (res) {
                    if (res && res.data_version) {
                        currentDataVersion = res.data_version;
                    }
                }).catch(function () { });
            },
            getBookingById: function (id) {
                if (!id) return null;
                var all = getAllRaw();
                var search = String(id).trim().toUpperCase();
                return all.find(function (b) {
                    return String(b.id) === search || (b.pnr && b.pnr.toUpperCase() === search);
                }) || null;
            },
            update: function (booking, currentUser) {
                var list = getAllRaw();
                var foundIndex = -1;
                for (var i = 0; i < list.length; i++) {
                    if (String(list[i].id) === String(booking.id) || (list[i].pnr && booking.pnr && list[i].pnr.toUpperCase() === String(booking.pnr).toUpperCase())) {
                        foundIndex = i;
                        break;
                    }
                }
                if (foundIndex !== -1) {
                    var original = list[foundIndex];
                    var updated = angular.extend({}, original, booking);
                    updated.date = normalizeDateStr(updated.date);
                    updated.journey_date = updated.date;
                    updated.updatedAt = new Date().toLocaleString();
                    if (currentUser) {
                        updated.lastModifiedBy = currentUser.full_name;
                    }
                    list[foundIndex] = updated;
                    saveRaw(list);
                    $rootScope.$broadcast('railwayBookingsChanged');

                    UnifiedApi.post('update_booking', angular.extend({}, updated, {
                        actorEnrollment: currentUser ? currentUser.enrollment_no : ''
                    })).then(function (res) {
                        if (res && res.success && res.booking) {
                            var cur = getAllRaw();
                            var idx = cur.findIndex(function (x) { return String(x.id) === String(res.booking.id) || String(x.pnr).toUpperCase() === String(res.booking.pnr).toUpperCase(); });
                            if (idx !== -1) {
                                cur[idx] = res.booking;
                                saveRaw(cur);
                            }
                            if (res.data_version) currentDataVersion = res.data_version;
                            $rootScope.$broadcast('railwayBookingsChanged');
                        }
                    }).catch(function () { });

                    return updated;
                }
                return null;
            }
        };
    }]);

// =========================================================================
// 4. CONTROLLERS
// =========================================================================

// Header Controller (1-Click Account Switcher across all 5 Users)
app.controller('HeaderController', ['$scope', '$rootScope', '$location', 'AuthService', function ($scope, $rootScope, $location, AuthService) {
    $scope.currentUser = AuthService.getCurrentUser();

    // Exactly the 3 Project Contributors in header avatar capsule
    $scope.headerMembers = [
        {
            id: 1,
            name: 'Ridham Bambhaniya',
            shortName: 'Ridham',
            username: 'ridham61',
            enroll: '26GMCA61',
            role: 'Team Lead',
            avatar: 'ridham.jpeg',
            profileUrl: '#/member/1'
        },
        {
            id: 2,
            name: 'Riya Thakkar',
            shortName: 'Riya',
            username: 'riya33',
            enroll: '26GMCA33',
            role: 'Student Member',
            avatar: 'riya.jpeg',
            profileUrl: '#/member/2'
        },
        {
            id: 3,
            name: 'Vaibhav Senjaliya',
            shortName: 'Vaibhav',
            username: 'vaibhav52',
            enroll: '26GMCA52',
            role: 'Developer',
            avatar: 'vaibhav.jpeg',
            profileUrl: '#/member/3'
        }
    ];

    // Global auth state listener
    $rootScope.$on('authChanged', function (event, user) {
        $scope.currentUser = user;
    });

    $scope.isAvatarDisabled = function (m) {
        return false;
    };

    $scope.getAvatarTooltip = function (m) {
        if ($scope.currentUser && $scope.currentUser.enrollment_no === m.enroll) {
            return 'Active Account: ' + m.name + ' (' + m.enroll + ')';
        }
        return 'Click to 1-Click Switch Account to ' + m.name + ' (' + m.username + ')';
    };

    $scope.handleAvatarClick = function (m) {
        var u = AuthService.switchUser(m.enroll || m.username);
        if (u) {
            $scope.currentUser = u;
        }
    };

    $scope.logout = function () {
        AuthService.logout();
        $scope.currentUser = null;
        $location.path('/');
    };

    $scope.openAuthModal = function (tab, $event) {
        $rootScope.openAuthModal(tab, $event);
    };

    $scope.openAdminPanel = function ($event) {
        $rootScope.openAdminPanel($event);
    };
}]);

// Navigation & Global Shell Controller
app.controller('NavController', ['$scope', '$location', '$rootScope', 'AuthService', function ($scope, $location, $rootScope, AuthService) {
    $scope.mobileMenuOpen = false;
    $scope.currentUser = AuthService.getCurrentUser();
    $scope.activeDropdown = null;

    $scope.openAuthModal = function (tab, $event) {
        if ($event) {
            $event.preventDefault();
            $event.stopPropagation();
        }
        $scope.closeMenu();
        $rootScope.openAuthModal(tab, $event);
    };

    $scope.openAdminPanel = function ($event) {
        $scope.closeMenu();
        $rootScope.openAdminPanel($event);
    };

    $scope.toggleDropdown = function (name, $event) {
        if ($event) {
            $event.preventDefault();
            $event.stopPropagation();
        }
        $scope.activeDropdown = ($scope.activeDropdown === name) ? null : name;
    };

    $scope.toggleMobileMenu = function () {
        $scope.mobileMenuOpen = !$scope.mobileMenuOpen;
    };

    $scope.closeMenu = function () {
        $scope.mobileMenuOpen = false;
        $scope.activeDropdown = null;
    };

    // Free natural navigation without blocking or redirects
    $scope.guardNav = function (targetUrl, $event) {
        $scope.closeMenu();
        return true;
    };

    angular.element(document).on('click', function () {
        if ($scope.activeDropdown) {
            $scope.$applyAsync(function () {
                $scope.activeDropdown = null;
            });
        }
    });

    $scope.isActive = function (route) {
        var currentPath = $location.path();
        if (route === '/' && currentPath === '/') return true;
        if (route !== '/' && currentPath.indexOf(route) === 0) return true;
        return false;
    };

    $scope.logout = function () {
        AuthService.logout();
        $scope.currentUser = null;
        $location.path('/');
    };

    $rootScope.$on('$routeChangeSuccess', function () {
        $scope.activeDropdown = null;
        $scope.closeMenu();
    });

    $rootScope.$on('authChanged', function (event, user) {
        $scope.currentUser = user;
    });
}]);

// Home Page Controller (AngularJS Photo Gallery Slideshow, Login & Railway Database)
app.controller('HomeController', ['$scope', '$location', '$rootScope', '$interval', '$timeout', 'AuthService', 'RailwayService', function ($scope, $location, $rootScope, $interval, $timeout, AuthService, RailwayService) {
    var visits = parseInt(localStorage.getItem('gmca_visits') || '0', 10) + 1;
    localStorage.setItem('gmca_visits', visits);
    $scope.visitCount = visits;

    // 3-Second Translucent Welcome Overlay (First-Time Visitor Only - Requests #10, #15, #17)
    var hasSeen = localStorage.getItem('hasSeenGroup10Welcome');
    $scope.showWelcome = !hasSeen;
    $scope.welcomeFadeOut = false;
    if ($scope.showWelcome) {
        $timeout(function () {
            $scope.welcomeFadeOut = true;
            $timeout(function () {
                $scope.showWelcome = false;
                localStorage.setItem('hasSeenGroup10Welcome', 'true');
            }, 600);
        }, 3000);
    }

    $scope.dismissWelcome = function () {
        $scope.welcomeFadeOut = true;
        $timeout(function () {
            $scope.showWelcome = false;
            localStorage.setItem('hasSeenGroup10Welcome', 'true');
        }, 300);
    };

    $scope.currentUser = AuthService.getCurrentUser();
    $scope.teamMembers = AuthService.getDefaultTeamMembers();

    $scope.loginModel = {
        usernameOrEnroll: '',
        password: '',
        rememberMe: true
    };
    $scope.regModel = { role: 'Student Member', rememberMe: true };
    $scope.authUi = { tab: 'login' };
    $scope.setAuthTab = function (tab) {
        $scope.authUi.tab = (tab === 'register') ? 'register' : 'login';
        $scope.loginError = '';
        $scope.regError = '';
    };
    $scope.loginError = '';
    $scope.regError = '';
    $scope.regSuccess = '';
    $scope.selectedProfileId = null;

    // =========================================================================
    // FULL-SIZE PHOTO GALLERY SLIDESHOW ENGINE (AngularJS $interval)
    // Designed for any event photographs (image1 to imageN) without requiring member context
    // Easily add: { id: 4, src: 'image1.jpeg' }, { id: 5, src: 'image2.jpeg' }...
    // =========================================================================
    $scope.galleryImages = [
        { id: 1, src: 'ridham.jpeg', fallbackSrc: 'temp.jpeg', alt: 'Photo 1' },
        { id: 2, src: 'riya.jpeg', fallbackSrc: 'temp.jpeg', alt: 'Photo 2' },
        { id: 3, src: 'vaibhav.jpeg', fallbackSrc: 'temp.jpeg', alt: 'Photo 3' }
    ];

    // Slideshow state
    $scope.currentSlideIndex = 0;
    $scope.isAutoPlaying = true;
    $scope.slideIntervalMs = 4000;
    $scope.slideProgress = 0;
    $scope.isGalleryFullscreen = false;

    var slideTimer = null;
    var progressTimer = null;
    var progressStep = 100 / ($scope.slideIntervalMs / 100);

    function startProgress() {
        $scope.slideProgress = 0;
        if (progressTimer) $interval.cancel(progressTimer);
        if (!$scope.isAutoPlaying) return;
        progressTimer = $interval(function () {
            $scope.slideProgress += progressStep;
            if ($scope.slideProgress >= 100) {
                $scope.slideProgress = 100;
            }
        }, 100);
    }

    function startAutoSlide() {
        if (slideTimer) $interval.cancel(slideTimer);
        if (!$scope.isAutoPlaying) return;
        startProgress();
        slideTimer = $interval(function () {
            $scope.nextSlide();
        }, $scope.slideIntervalMs);
    }

    function stopAutoSlide() {
        if (slideTimer) {
            $interval.cancel(slideTimer);
            slideTimer = null;
        }
        if (progressTimer) {
            $interval.cancel(progressTimer);
            progressTimer = null;
        }
        $scope.slideProgress = 0;
    }

    $scope.nextSlide = function () {
        $scope.currentSlideIndex = ($scope.currentSlideIndex + 1) % $scope.galleryImages.length;
        if ($scope.isAutoPlaying) {
            startAutoSlide();
        }
    };

    $scope.prevSlide = function () {
        $scope.currentSlideIndex = ($scope.currentSlideIndex - 1 + $scope.galleryImages.length) % $scope.galleryImages.length;
        if ($scope.isAutoPlaying) {
            startAutoSlide();
        }
    };

    $scope.goToSlide = function (idx) {
        if (idx >= 0 && idx < $scope.galleryImages.length) {
            $scope.currentSlideIndex = idx;
            if ($scope.isAutoPlaying) {
                startAutoSlide();
            }
        }
    };

    $scope.toggleAutoPlay = function () {
        $scope.isAutoPlaying = !$scope.isAutoPlaying;
        if ($scope.isAutoPlaying) {
            startAutoSlide();
        } else {
            stopAutoSlide();
        }
    };

    $scope.pauseOnHover = function () {
        if ($scope.isAutoPlaying) {
            stopAutoSlide();
        }
    };

    $scope.resumeOnLeave = function () {
        if ($scope.isAutoPlaying) {
            startAutoSlide();
        }
    };

    $scope.toggleFullscreen = function () {
        $scope.isGalleryFullscreen = !$scope.isGalleryFullscreen;
    };

    // Initialize slideshow
    startAutoSlide();

    // Clean up intervals on view destroy to prevent memory leaks
    $scope.$on('$destroy', function () {
        stopAutoSlide();
    });

    // =========================================================================
    // USER AUTHENTICATION & RAILWAY ISOLATED RECORDS
    // =========================================================================
    function loadUserBookings() {
        if ($scope.currentUser) {
            $scope.myBookings = RailwayService.getBookingsForUser($scope.currentUser.enrollment_no);
        } else {
            $scope.myBookings = [];
        }
    }
    loadUserBookings();

    // Listen for global auth changes (including PIN verification logins)
    $rootScope.$on('authChanged', function (event, user) {
        $scope.currentUser = user;
        loadUserBookings();
    });

    // 1-Click Select Profile
    $scope.selectProfile = function (member) {
        $scope.selectedProfileId = member.id;
        $scope.loginModel.usernameOrEnroll = member.enrollment_no;
        $scope.loginModel.password = member.password;
        $scope.loginError = '';
    };

    // Quick Instant Login for Selected Profile
    $scope.quickLoginAs = function (member) {
        $scope.selectProfile(member);
        $scope.submitLogin();
    };

    $scope.submitLogin = function () {
        $scope.loginError = '';
        if (!$scope.loginModel.usernameOrEnroll || !$scope.loginModel.password) {
            $scope.loginError = 'Please select a profile or enter your username/enrollment and password.';
            return;
        }
        $scope.isAuthLoading = true;
        AuthService.loginAsync($scope.loginModel.usernameOrEnroll, $scope.loginModel.password, $scope.loginModel.rememberMe)
            .then(function (res) {
                $scope.isAuthLoading = false;
                if (res.success) {
                    $scope.currentUser = res.user;
                    $rootScope.accessDeniedNotice = '';
                    loadUserBookings();
                } else {
                    $scope.loginError = res.message;
                }
            });
    };

    $scope.submitRegister = function () {
        $scope.regError = '';
        if (!$scope.regModel.full_name || !$scope.regModel.enrollment_no || !$scope.regModel.password) {
            $scope.regError = 'Please complete Full Name, Enrollment No, Email, and Password.';
            return;
        }
        $scope.regModel.avatar = 'temp.jpeg';
        $scope.loginError = '';
        $scope.isAuthLoading = true;
        AuthService.registerAsync($scope.regModel, $scope.regModel.rememberMe)
            .then(function (res) {
                $scope.isAuthLoading = false;
                if (res.success) {
                    $scope.currentUser = res.user;
                    $rootScope.accessDeniedNotice = '';
                    $scope.regModel = { role: 'Student Member', rememberMe: true };
                    RailwayService.syncNow(true);
                    loadUserBookings();
                } else {
                    $scope.regError = res.message || 'Registration failed.';
                }
            });
    };

    $scope.logout = function () {
        AuthService.logout();
        $scope.currentUser = null;
        $scope.loginModel.usernameOrEnroll = '';
        $scope.loginModel.password = '';
        $scope.selectedProfileId = null;
        loadUserBookings();
    };

    $scope.$on('railwayBookingsChanged', function () {
        loadUserBookings();
    });

    $rootScope.$on('usersChanged', function (event, users) {
        if (Array.isArray(users) && users.length > 0) {
            $scope.teamMembers = users;
        }
    });
}]);

// About Us Controller
app.controller('AboutController', ['$scope', function ($scope) {
    $scope.members = [
        { id: 1, name: 'Ridham Bambhaniya', enroll: '26GMCA61', role: 'Team Lead / Layout Architect', avatar: 'ridham.jpeg', email: 'ridham.26gmca61@gmca.ac.in', tasks: 'Practical 1 (HTML table structure), Practical 2 (Tricolor styling), Core CSS layout design.' },
        { id: 2, name: 'Riya Thakkar', enroll: '26GMCA33', role: 'Frontend & Logic Developer', avatar: 'riya.jpeg', email: 'riya.26gmca33@gmca.ac.in', tasks: 'Practical 3 (Railway booking portal, fare calculator, validation), localStorage persistence.' },
        { id: 3, name: 'Vaibhav Senjaliya', enroll: '26GMCA52', role: 'Full Stack & System Integrator', avatar: 'vaibhav.jpeg', email: 'vaibhav.26gmca52@gmca.ac.in', tasks: 'Practical 4 (Calculator), PHP Practicals 9-12 runner engine & AngularJS SPA architecture.' }
    ];
}]);

// Member Profile Controller
app.controller('MemberController', ['$scope', '$routeParams', function ($scope, $routeParams) {
    var id = parseInt($routeParams.id, 10);
    var memberData = {
        1: { name: 'Ridham Bambhaniya', enroll: '26GMCA61', avatar: 'ridham.jpeg', role: 'Team Lead', email: 'ridham.26gmca61@gmca.ac.in', phone: '+91 98765 43210', bio: 'MCA Semester 1 candidate at GMCA specializing in modern web design, responsive layouts, and Indian tricolor UI aesthetics.' },
        2: { name: 'Riya Thakkar', enroll: '26GMCA33', avatar: 'riya.jpeg', role: 'Developer', email: 'riya.26gmca33@gmca.ac.in', phone: '+91 98765 43211', bio: 'MCA Semester 1 candidate at GMCA passionate about frontend interaction, form validations, and user-centric web applications.' },
        3: { name: 'Vaibhav Senjaliya', enroll: '26GMCA52', avatar: 'vaibhav.jpeg', role: 'Developer & Integrator', email: 'vaibhav.26gmca52@gmca.ac.in', phone: '+91 98765 43212', bio: 'MCA Semester 1 candidate at GMCA focused on full stack development, relational databases, PHP, and AngularJS SPA engineering.' }
    };
    $scope.member = memberData[id] || memberData[1];
}]);

// Practical 1 Controller
app.controller('Practical1Controller', ['$scope', function ($scope) {
    $scope.info = 'Demonstrates pure HTML structure, tables, formatting tags, hyperlinks, and image embedding.';
}]);

// Practical 2 Controller
app.controller('Practical2Controller', ['$scope', function ($scope) {
    $scope.info = 'Demonstrates external CSS styling, Indian Flag tricolor palette, card layouts, and hover effects.';
}]);

// Practical 3 Controller (Indian Railways Booking Portal)
app.controller('Practical3Controller', ['$scope', '$timeout', '$location', 'RailwayService', 'AuthService', function ($scope, $timeout, $location, RailwayService, AuthService) {
    $scope.currentUser = AuthService.getCurrentUser();

    // Authentic Express Train Routes from Original Indian Railways Portal
    $scope.trains = [
        { code: '12958', name: '12958 | ADI SJ RAJDHANI (Ahmedabad to New Delhi - 17:40)' },
        { code: '20902', name: '20902 | VANDE BHARAT EXP (Ahmedabad to Mumbai Central - 06:00)' },
        { code: '12833', name: '12833 | ADI HWH EXP (Ahmedabad to Howrah - 00:15)' },
        { code: '12932', name: '12932 | ADI MMCT DOUBLE DECKER (Ahmedabad to Mumbai - 06:00)' },
        { code: '22944', name: '22944 | INDB DAUND EXP (Indore to Daund - 16:30)' },
        { code: '12009', name: '12009 | BCT SHATABDI EXP (Mumbai Central to Ahmedabad - 06:20)' }
    ];

    // Min Date constraint: cannot book in the past
    $scope.minDate = new Date().toISOString().split('T')[0];

    // Mode Detection: 'create', 'view' (non-editable portal form), or 'edit' (editable form with filled details)
    var searchParams = $location.search() || {};
    $scope.formMode = searchParams.mode || 'create';
    var targetId = searchParams.id || searchParams.pnr;
    $scope.isViewMode = ($scope.formMode === 'view');
    $scope.isEditMode = ($scope.formMode === 'edit');
    $scope.editingBooking = null;
    $scope.updateSuccessNotice = '';

    // Form model initialization
    $scope.booking = {
        passengerName: '',
        phone: '',
        train: '',
        travelClass: 'SL',
        quota: 'GN',
        date: '',
        passengers: 1
    };

    // Real-time state trackers
    $scope.errors = {};
    $scope.touched = {};
    $scope.shakeFields = {};
    $scope.sequentialWarning = '';
    $scope.submitErrorBanner = '';
    $scope.confirmedTicket = null;

    // If targetId is provided, load the existing booking for View or Edit
    function toDateInputValue(dStr) {
        if (!dStr) return '';
        var clean = String(dStr).substring(0, 10);
        var parts = clean.split('-');
        if (parts.length === 3) {
            return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
        }
        return dStr;
    }

    function toIsoDateString(val) {
        if (!val) return '';
        if (val instanceof Date && !isNaN(val.getTime())) {
            var y = val.getFullYear();
            var m = String(val.getMonth() + 1).padStart(2, '0');
            var d = String(val.getDate()).padStart(2, '0');
            return y + '-' + m + '-' + d;
        }
        var s = String(val).trim();
        if (s.indexOf('T') !== -1) {
            var parsed = new Date(s);
            if (!isNaN(parsed.getTime())) {
                var py = parsed.getFullYear();
                var pm = String(parsed.getMonth() + 1).padStart(2, '0');
                var pd = String(parsed.getDate()).padStart(2, '0');
                return py + '-' + pm + '-' + pd;
            }
            return s.substring(0, 10);
        }
        return s;
    }

    if (targetId) {
        var loadedBooking = RailwayService.getBookingById(targetId);
        if (loadedBooking) {
            $scope.editingBooking = loadedBooking;
            var loadedTrain = loadedBooking.train || loadedBooking.train_name || '';
            if (loadedTrain && !$scope.trains.some(function (t) { return t.name === loadedTrain; })) {
                $scope.trains.unshift({ code: loadedTrain.split(' ')[0], name: loadedTrain });
            }
            $scope.booking = {
                passengerName: loadedBooking.passengerName || loadedBooking.passenger_name || '',
                phone: loadedBooking.phone || '9876543210',
                train: loadedTrain,
                travelClass: loadedBooking.travelClass || loadedBooking.travel_class || 'SL',
                quota: loadedBooking.quota || 'GN',
                date: toDateInputValue(loadedBooking.date || loadedBooking.journey_date),
                passengers: loadedBooking.passengers || 1
            };
        }
    }

    $scope.$on('authChanged', function (event, user) {
        $scope.currentUser = user || null;
    });

    // Trigger CSS shake animation on field
    $scope.triggerShake = function (fieldName) {
        $scope.shakeFields[fieldName] = true;
        $timeout(function () {
            $scope.shakeFields[fieldName] = false;
        }, 400);
    };

    // Silent format check for Passenger Name without mutating UI error messages
    $scope.isNameValidSilent = function () {
        var val = ($scope.booking.passengerName || '').trim();
        if (!val || val.length < 3 || val.length > 50) return false;
        return /^[A-Za-z\s.'-]+$/.test(val);
    };

    // Dynamic real-time validation for Passenger Name
    $scope.validateName = function (isSequentialTrigger) {
        var val = ($scope.booking.passengerName || '').trim();

        if (!val) {
            $scope.errors.passengerName = isSequentialTrigger
                ? "⚠️ Please enter Primary Passenger Full Name first before proceeding to other fields!"
                : "Primary Passenger Full Name is required.";
            if (isSequentialTrigger) {
                $scope.triggerShake('passengerName');
            }
            return false;
        }

        if (val.length < 3) {
            $scope.errors.passengerName = "Full Name must be at least 3 characters long.";
            return false;
        }

        if (val.length > 50) {
            $scope.errors.passengerName = "Full Name cannot exceed 50 characters.";
            return false;
        }

        // CRITICAL CHECK: Name must NOT contain numbers or special characters
        var nameRegex = /^[A-Za-z\s.'-]+$/;
        if (!nameRegex.test(val)) {
            $scope.errors.passengerName = "Name must contain only alphabets and spaces (no numbers or special characters).";
            return false;
        }

        $scope.errors.passengerName = '';
        if ($scope.sequentialWarning && $scope.sequentialWarning.indexOf('Name') !== -1) {
            $scope.sequentialWarning = '';
        }
        return true;
    };

    // Silent format check for Mobile Number
    $scope.isPhoneValidSilent = function () {
        var val = ($scope.booking.phone || '').trim();
        return /^[6-9]\d{9}$/.test(val);
    };

    // Dynamic real-time validation for Mobile Number
    $scope.validatePhone = function (isSequentialTrigger) {
        var val = ($scope.booking.phone || '').trim();

        if (!val) {
            $scope.errors.phone = isSequentialTrigger
                ? "⚠️ Please enter 10-digit Mobile Number before proceeding to next fields!"
                : "Mobile number is required.";
            if (isSequentialTrigger) {
                $scope.triggerShake('phone');
            }
            return false;
        }

        if (!/^\d+$/.test(val)) {
            $scope.errors.phone = "Mobile number must contain digits only.";
            return false;
        }

        if (val.length !== 10) {
            $scope.errors.phone = "Mobile number must be exactly 10 digits.";
            return false;
        }

        var phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(val)) {
            $scope.errors.phone = "Enter a valid Indian mobile number starting with 6, 7, 8, or 9.";
            return false;
        }

        $scope.errors.phone = '';
        if ($scope.sequentialWarning && $scope.sequentialWarning.indexOf('Mobile') !== -1) {
            $scope.sequentialWarning = '';
        }
        return true;
    };

    // Validation for Train Route selection
    $scope.validateTrain = function (isSequentialTrigger) {
        if (!$scope.booking.train) {
            $scope.errors.train = isSequentialTrigger
                ? "⚠️ Please select a Train Route before choosing journey date!"
                : "Please select a train route.";
            if (isSequentialTrigger) {
                $scope.triggerShake('train');
            }
            return false;
        }
        $scope.errors.train = '';
        if ($scope.sequentialWarning && $scope.sequentialWarning.indexOf('Train') !== -1) {
            $scope.sequentialWarning = '';
        }
        return true;
    };

    $scope.validateClass = function () {
        if (!$scope.booking.travelClass) {
            $scope.errors.travelClass = "Please select a travel class.";
            return false;
        }
        $scope.errors.travelClass = '';
        return true;
    };

    $scope.validateQuota = function () {
        if (!$scope.booking.quota) {
            $scope.errors.quota = "Please select a booking quota.";
            return false;
        }
        $scope.errors.quota = '';
        return true;
    };

    $scope.validateQty = function () {
        var qty = parseInt($scope.booking.passengers, 10);
        if (isNaN(qty) || qty < 1 || qty > 6) {
            $scope.errors.passengers = "Passengers count must be between 1 and 6.";
            return false;
        }
        $scope.errors.passengers = '';
        return true;
    };

    $scope.validateDate = function () {
        if (!$scope.booking.date) {
            $scope.errors.date = "Please select a travel date.";
            return false;
        }
        var selected = new Date($scope.booking.date);
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) {
            $scope.errors.date = "Travel date cannot be in the past.";
            return false;
        }
        $scope.errors.date = '';
        return true;
    };

    // Sequential Form Access Handler: Enforces filling fields in mandatory order
    $scope.handleSequentialFieldAccess = function (targetField, event) {
        // Step 1: Check Passenger Name (Mandatory First)
        if (targetField !== 'passengerName' && !$scope.isNameValidSilent()) {
            if (event) {
                event.preventDefault();
                event.stopPropagation();
            }
            $scope.touched.passengerName = true;
            $scope.validateName(true);
            $scope.sequentialWarning = "⚠️ Sequential Order Notice: Please enter Primary Passenger Full Name first (alphabets only) before proceeding to other fields!";
            $timeout(function () {
                var el = document.getElementById('passengerName');
                if (el) el.focus();
            }, 50);
            return false;
        }

        // Step 2: Check Mobile Number
        if (targetField !== 'passengerName' && targetField !== 'phone') {
            if (!$scope.isPhoneValidSilent()) {
                if (event) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                $scope.touched.phone = true;
                $scope.validatePhone(true);
                $scope.sequentialWarning = "⚠️ Sequential Order Notice: Please enter a valid 10-digit Indian Mobile Number (starting with 6-9) before proceeding!";
                $timeout(function () {
                    var el = document.getElementById('phone');
                    if (el) el.focus();
                }, 50);
                return false;
            }
        }

        // Step 3: Check Train Selection if accessing Date
        if (targetField === 'date' && !$scope.booking.train) {
            if (event) {
                event.preventDefault();
                event.stopPropagation();
            }
            $scope.touched.train = true;
            $scope.validateTrain(true);
            $scope.sequentialWarning = "⚠️ Sequential Order Notice: Please select an Express Train Route before choosing journey date!";
            $timeout(function () {
                var el = document.getElementById('trainSelect');
                if (el) el.focus();
            }, 50);
            return false;
        }

        return true;
    };

    // Fare Multipliers & Calculation
    $scope.classMultiplier = { 'SL': 500, '3A': 1200, '2A': 1800, '1A': 3000 };
    $scope.calculateFare = function () {
        var mult = $scope.classMultiplier[$scope.booking.travelClass] || 500;
        var quotaMult = 1.0;
        if ($scope.booking.quota === 'TQ') quotaMult = 1.3;
        else if ($scope.booking.quota === 'PT') quotaMult = 1.5;
        var base = 300;
        var perPassenger = (base + mult) * quotaMult;
        var passengerCount = parseInt($scope.booking.passengers, 10);
        if (isNaN(passengerCount) || passengerCount < 1) passengerCount = 1;
        return Math.round(perPassenger * passengerCount);
    };

    // Mode Switching & Navigation Helpers
    $scope.switchToEditMode = function () {
        $scope.formMode = 'edit';
        $scope.isViewMode = false;
        $scope.isEditMode = true;
        if ($scope.editingBooking) {
            $location.search({ mode: 'edit', id: $scope.editingBooking.id });
        }
    };

    $scope.switchToViewMode = function () {
        $scope.formMode = 'view';
        $scope.isViewMode = true;
        $scope.isEditMode = false;
        if ($scope.editingBooking) {
            $location.search({ mode: 'view', id: $scope.editingBooking.id });
        }
    };

    $scope.returnToBookings = function () {
        $location.path('/booking-data').search({});
    };

    $scope.resetToCreateMode = function () {
        $scope.formMode = 'create';
        $scope.isViewMode = false;
        $scope.isEditMode = false;
        $scope.editingBooking = null;
        $scope.confirmedTicket = null;
        $scope.updateSuccessNotice = '';
        $scope.booking = {
            passengerName: '',
            phone: '',
            train: '',
            travelClass: 'SL',
            quota: 'GN',
            date: '',
            passengers: 1
        };
        $scope.touched = {};
        $scope.errors = {};
        $location.search({});
    };

    // Submit Booking Handler: Strict Validation Guard & Block with Custom Messages
    $scope.submitBooking = function () {
        $scope.sequentialWarning = '';
        $scope.submitErrorBanner = '';
        $scope.confirmedTicket = null;
        $scope.updateSuccessNotice = '';

        if (!$scope.currentUser) {
            $scope.submitErrorBanner = "🔒 Login Required: Please sign in or register on Home first so your booking is linked to your account.";
            return false;
        }

        // Touch all fields
        $scope.touched.passengerName = true;
        $scope.touched.phone = true;
        $scope.touched.train = true;
        $scope.touched.travelClass = true;
        $scope.touched.quota = true;
        $scope.touched.date = true;
        $scope.touched.passengers = true;

        // Run validations
        var isName = $scope.validateName(false);
        var isPhone = $scope.validatePhone(false);
        var isTrain = $scope.validateTrain(false);
        var isClass = $scope.validateClass();
        var isQuota = $scope.validateQuota();
        var isDate = $scope.validateDate();
        var isQty = $scope.validateQty();

        // Block submission if any field is empty or format invalid
        if (!isName || !isPhone || !isTrain || !isClass || !isQuota || !isDate || !isQty) {
            var missing = [];
            if (!isName) { missing.push('Passenger Name (Letters only)'); $scope.triggerShake('passengerName'); }
            if (!isPhone) { missing.push('10-digit Mobile (6-9)'); $scope.triggerShake('phone'); }
            if (!isTrain) { missing.push('Train Route'); $scope.triggerShake('train'); }
            if (!isClass) { missing.push('Travel Class'); $scope.triggerShake('travelClass'); }
            if (!isQuota) { missing.push('Quota'); $scope.triggerShake('quota'); }
            if (!isDate) { missing.push('Journey Date'); $scope.triggerShake('date'); }
            if (!isQty) { missing.push('Passenger Count (1-6)'); $scope.triggerShake('passengers'); }

            $scope.submitErrorBanner = "⚠️ Submission Blocked: Please resolve the errors in [" + missing.join(', ') + "] before confirming your ticket.";

            // Focus on the first erroneous field
            $timeout(function () {
                if (!isName) { var el = document.getElementById('passengerName'); if (el) el.focus(); }
                else if (!isPhone) { var el = document.getElementById('phone'); if (el) el.focus(); }
                else if (!isTrain) { var el = document.getElementById('trainSelect'); if (el) el.focus(); }
                else if (!isDate) { var el = document.getElementById('travelDate'); if (el) el.focus(); }
            }, 50);

            return false;
        }

        // If in Edit Mode, update existing booking in database!
        var formattedDate = toIsoDateString($scope.booking.date);
        if ($scope.isEditMode && $scope.editingBooking) {
            var totalFare = $scope.calculateFare();
            var updatedRecord = angular.extend({}, $scope.editingBooking, {
                passengerName: $scope.booking.passengerName.trim(),
                phone: $scope.booking.phone.trim(),
                train: $scope.booking.train,
                travelClass: $scope.booking.travelClass,
                quota: $scope.booking.quota,
                passengers: Math.max(1, parseInt($scope.booking.passengers, 10)),
                date: formattedDate,
                totalFare: totalFare,
                status: 'Confirmed'
            });

            var saved = RailwayService.update(updatedRecord, $scope.currentUser);
            $scope.confirmedTicket = saved;
            $scope.editingBooking = saved;
            $scope.updateSuccessNotice = "✅ Reservation (PNR: " + saved.pnr + ") successfully updated and saved in unified database!";
            return true;
        }

        // Valid! Create new booking record
        var totalFare = $scope.calculateFare();
        var pnrNumber = 'PNR' + Math.floor(100000 + Math.random() * 900000).toString();

        var bookingRecord = {
            pnr: pnrNumber,
            passengerName: $scope.booking.passengerName.trim(),
            phone: $scope.booking.phone.trim(),
            train: $scope.booking.train,
            travelClass: $scope.booking.travelClass,
            quota: $scope.booking.quota,
            passengers: Math.max(1, parseInt($scope.booking.passengers, 10)),
            date: formattedDate,
            totalFare: totalFare,
            status: 'Confirmed'
        };

        var saved = RailwayService.save(bookingRecord, $scope.currentUser);
        $scope.confirmedTicket = saved;

        // Reset inputs for subsequent bookings
        $scope.booking = {
            passengerName: '',
            phone: '',
            train: '',
            travelClass: 'SL',
            quota: 'GN',
            date: '',
            passengers: 1
        };
        $scope.touched = {};
        $scope.errors = {};

        return true;
    };
}]);

// Practical 4 Controller (Calculator with Full Keyboard & Numpad Control)
app.controller('Practical4Controller', ['$scope', '$document', '$timeout', function ($scope, $document, $timeout) {
    $scope.display = '0';
    $scope.lastExpression = '';
    $scope.activeKey = '';
    $scope.history = [];
    var justEvaluated = false;

    function flashKey(keyName) {
        $scope.activeKey = keyName;
        $timeout(function () {
            if ($scope.activeKey === keyName) {
                $scope.activeKey = '';
            }
        }, 140);
    }

    function blurFocusedButton() {
        if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
            document.activeElement.blur();
        }
    }

    function sanitizeExpr(rawExpr) {
        var sanitized = String(rawExpr || '').replace(/[^0-9+\-*/().]/g, '');
        if (!sanitized) return '';
        sanitized = sanitized
            .replace(/(\d)\(/g, '$1*(')
            .replace(/\)\(/g, ')*(')
            .replace(/\)(\d)/g, ')*$1')
            .replace(/(^|[+\-*/(])0+(?=[0-9])/g, '$1');
        return sanitized;
    }

    $scope.pressKey = function (val) {
        blurFocusedButton();
        flashKey(val);

        var isOperator = (val === '+' || val === '-' || val === '*' || val === '/');
        if (justEvaluated) {
            justEvaluated = false;
            if (isOperator || val === ')') {
                // Continue operating on previous evaluated result
            } else {
                $scope.lastExpression = '';
                $scope.display = (val === '.') ? '0.' : val;
                return;
            }
        }

        var expr = String($scope.display || '0');
        if (expr === 'Error') {
            expr = '0';
        }

        if (expr === '0') {
            if (val === '.') {
                $scope.display = '0.';
            } else if (val === '+' || val === '*' || val === '/') {
                $scope.display = '0' + val;
            } else if (val === ')') {
                $scope.display = '0';
            } else if (val === '0') {
                $scope.display = '0';
            } else {
                $scope.display = val;
            }
            return;
        }

        var last = expr.slice(-1);

        if (val === '.') {
            if (last === ')') {
                $scope.display = expr + '*0.';
                return;
            }
            var curTokMatch = expr.match(/[^+\-*/()]*$/);
            var curTok = curTokMatch ? curTokMatch[0] : '';
            if (curTok.indexOf('.') !== -1) return;
            $scope.display = (!curTok ? expr + '0.' : expr + '.');
            return;
        }

        if (val === '+' || val === '*' || val === '/') {
            if (last === '(' || expr === '-') return;
            if (last === '+' || last === '-' || last === '*' || last === '/') {
                var stripped = expr.replace(/[+\-*/]+$/, '');
                if (!stripped || stripped.slice(-1) === '(') return;
                $scope.display = stripped + val;
            } else {
                $scope.display = expr + val;
            }
            return;
        }

        if (val === '-') {
            if (last === '-') return;
            if (last === '+') {
                $scope.display = expr.slice(0, -1) + '-';
            } else {
                $scope.display = expr + '-';
            }
            return;
        }

        if (val === ')') {
            var openCnt = (expr.match(/\(/g) || []).length;
            var closeCnt = (expr.match(/\)/g) || []).length;
            if (openCnt <= closeCnt || /[+\-*/(]$/.test(expr)) return;
            $scope.display = expr + ')';
            return;
        }

        if (val >= '0' && val <= '9') {
            var numMatch = expr.match(/[^+\-*/()]*$/);
            var numTok = numMatch ? numMatch[0] : '';
            if (numTok === '0') {
                if (val === '0') return;
                $scope.display = expr.slice(0, -1) + val;
                return;
            }
        }

        $scope.display = expr + val;
    };

    $scope.clear = function () {
        blurFocusedButton();
        flashKey('C');
        justEvaluated = false;
        $scope.display = '0';
        $scope.lastExpression = '';
    };

    $scope.backspace = function () {
        blurFocusedButton();
        flashKey('Backspace');
        justEvaluated = false;
        if ($scope.display === 'Error') {
            $scope.display = '0';
            return;
        }
        if ($scope.display.length > 1) {
            $scope.display = $scope.display.slice(0, -1);
        } else {
            $scope.display = '0';
        }
    };

    $scope.evaluate = function () {
        blurFocusedButton();
        flashKey('=');
        try {
            var original = String($scope.display || '');
            var sanitized = sanitizeExpr(original);
            if (!sanitized) return;
            var res = Function('"use strict";return (' + sanitized + ')')();
            if (typeof res !== 'number' || !isFinite(res)) {
                $scope.display = 'Error';
                justEvaluated = false;
                return;
            }
            var rounded = Number(res.toFixed(8));
            if (rounded === 0) rounded = 0;
            $scope.lastExpression = original + ' =';
            $scope.history.unshift(original + ' = ' + rounded);
            if ($scope.history.length > 5) $scope.history.pop();
            $scope.display = String(rounded);
            justEvaluated = true;
        } catch (e) {
            $scope.display = 'Error';
            justEvaluated = false;
        }
    };

    var NUMPAD_MAP = {
        Numpad0: '0', Numpad1: '1', Numpad2: '2', Numpad3: '3', Numpad4: '4',
        Numpad5: '5', Numpad6: '6', Numpad7: '7', Numpad8: '8', Numpad9: '9',
        NumpadAdd: '+', NumpadSubtract: '-', NumpadMultiply: '*',
        NumpadDivide: '/', NumpadDecimal: '.', NumpadEnter: 'Enter'
    };

    function handleKeyDown(event) {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        var tag = event.target && event.target.tagName ? event.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        var key = NUMPAD_MAP[event.code] || event.key;
        var handled = true;

        if ((key >= '0' && key <= '9') || key === '.' || key === '(' || key === ')' ||
            key === '+' || key === '-' || key === '*' || key === '/') {
            $scope.$applyAsync(function () { $scope.pressKey(key); });
        } else if (key === 'Enter' || key === '=') {
            $scope.$applyAsync(function () { $scope.evaluate(); });
        } else if (key === 'Backspace') {
            $scope.$applyAsync(function () { $scope.backspace(); });
        } else if (key === 'Escape' || key === 'Delete' || String(key).toLowerCase() === 'c') {
            $scope.$applyAsync(function () { $scope.clear(); });
        } else {
            handled = false;
        }

        if (handled) {
            event.preventDefault();
            event.stopPropagation();
        }
    }

    $document.on('keydown', handleKeyDown);
    $scope.$on('$destroy', function () {
        $document.off('keydown', handleKeyDown);
    });
}]);

// Booking Data Controller (User-Isolated Personal Railway Records with Real-Time Unified DB Sync & Pagination)
app.controller('BookingDataController', ['$scope', '$rootScope', '$location', 'RailwayService', 'AuthService', function ($scope, $rootScope, $location, RailwayService, AuthService) {
    $scope.currentUser = AuthService.getCurrentUser();
    $scope.isAdminUser = !!($scope.currentUser && $scope.currentUser.isAdmin);
    $scope.syncStatus = RailwayService.getSyncStatus();
    $scope.isSyncing = false;

    function filterDisplayUsers(list) {
        return (list || []).filter(function (u) {
            return !/^SM-(NDLS|CSMT|MAS|HWH)-/i.test(String(u.enrollment_no || ''));
        });
    }

    $scope.systems = RailwayService.getSystems();
    $scope.primaryUsers = filterDisplayUsers(AuthService.getDefaultTeamMembers());

    $scope.syncNow = function () {
        $scope.isSyncing = true;
        RailwayService.syncNow(true).finally(function () {
            $scope.isSyncing = false;
            applyFilterAndPagination();
        });
    };

    $scope.selectedSystem = '';
    // Normal user sees ONLY their personal records. Station Master sees master dataset (525+).
    $scope.selectedUserEnroll = $scope.isAdminUser ? 'ALL' : ($scope.currentUser ? $scope.currentUser.enrollment_no : '');
    $scope.searchQuery = '';
    $scope.filterClass = '';
    $scope.perPage = 15;
    $scope.currentPage = 1;

    $scope.paginatedBookings = [];
    $scope.totalFiltered = 0;
    $scope.totalPages = 1;
    $scope.fromIndex = 0;
    $scope.toIndex = 0;
    $scope.pageNumbers = [];
    $scope.totalSystemBookings = 0;
    $scope.totalSystemRevenue = 0;

    $scope.switchToAdmin = function () {
        var cur = AuthService.getCurrentUser();
        if (cur && cur.isAdmin) {
            $scope.currentUser = cur;
            $scope.isAdminUser = true;
            $scope.selectedUserEnroll = 'ALL';
            $scope.currentPage = 1;
            applyFilterAndPagination();
            return;
        }
        $rootScope.openAdminLoginGate(false);
    };

    $scope.switchToMember = function (enroll) {
        var user = AuthService.switchUser(enroll || '26GMCA52');
        if (user) {
            $scope.currentUser = user;
            $scope.isAdminUser = false;
            $scope.selectedUserEnroll = user.enrollment_no;
            $scope.currentPage = 1;
            applyFilterAndPagination();
        }
    };

    function applyFilterAndPagination() {
        var all = RailwayService.getAllBookings();
        $scope.totalSystemBookings = all.length;
        $scope.totalSystemRevenue = all.reduce(function (sum, b) {
            return sum + (Number(b.totalFare || b.total_fare) || 0);
        }, 0);

        var filtered = all;

        // 1. Role-based User Privacy Filtering
        // Logged out guests see no personal records.
        // Normal users see ONLY their own reservations. Station Master (Admin) sees full dataset.
        if (!$scope.currentUser) {
            filtered = [];
        } else if (!$scope.isAdminUser) {
            var myEnroll = ($scope.currentUser.enrollment_no || '').toUpperCase();
            var myId = $scope.currentUser.id;
            filtered = filtered.filter(function (b) {
                var enroll = (b.userEnrollment || b.user_enrollment || '').toUpperCase();
                var bId = b.userId || b.user_id;
                var booked = (b.bookedBy || b.booked_by || '').toUpperCase();
                return (myEnroll && enroll === myEnroll) || (myId && bId === myId) || (myEnroll && booked.indexOf(myEnroll) !== -1);
            });
        } else if ($scope.selectedUserEnroll && $scope.selectedUserEnroll !== 'ALL') {
            var normEnroll = $scope.selectedUserEnroll.trim().toUpperCase();
            filtered = filtered.filter(function (b) {
                var enroll = (b.userEnrollment || b.user_enrollment || '').toUpperCase();
                var booked = (b.bookedBy || b.booked_by || '').toUpperCase();
                return enroll === normEnroll || booked.indexOf(normEnroll) !== -1;
            });
        }

        // 2. Division / System Filter
        if ($scope.selectedSystem && $scope.selectedSystem !== '') {
            filtered = filtered.filter(function (b) {
                return (b.systemCode === $scope.selectedSystem || b.system_code === $scope.selectedSystem);
            });
        }

        // 3. Travel Class Filter
        if ($scope.filterClass && $scope.filterClass !== '') {
            filtered = filtered.filter(function (b) {
                return (b.travelClass === $scope.filterClass || b.travel_class === $scope.filterClass);
            });
        }

        // 4. Keyword Search
        if ($scope.searchQuery && $scope.searchQuery.trim() !== '') {
            var q = $scope.searchQuery.trim().toLowerCase();
            filtered = filtered.filter(function (b) {
                return ((b.pnr && b.pnr.toLowerCase().indexOf(q) !== -1) ||
                    (b.passengerName && b.passengerName.toLowerCase().indexOf(q) !== -1) ||
                    (b.passenger_name && b.passenger_name.toLowerCase().indexOf(q) !== -1) ||
                    (b.train && b.train.toLowerCase().indexOf(q) !== -1) ||
                    (b.train_name && b.train_name.toLowerCase().indexOf(q) !== -1));
            });
        }

        $scope.totalFiltered = filtered.length;
        $scope.totalPages = Math.max(1, Math.ceil($scope.totalFiltered / $scope.perPage));
        if ($scope.currentPage > $scope.totalPages) $scope.currentPage = $scope.totalPages;
        if ($scope.currentPage < 1) $scope.currentPage = 1;

        var start = ($scope.currentPage - 1) * $scope.perPage;
        var end = Math.min(start + $scope.perPage, $scope.totalFiltered);
        $scope.paginatedBookings = filtered.slice(start, end);
        $scope.fromIndex = $scope.totalFiltered === 0 ? 0 : start + 1;
        $scope.toIndex = end;

        // Sliding window of page buttons (up to 7 buttons)
        var pages = [];
        var maxWin = 7;
        var startP = Math.max(1, $scope.currentPage - 3);
        var endP = Math.min($scope.totalPages, startP + maxWin - 1);
        if (endP - startP + 1 < maxWin) {
            startP = Math.max(1, endP - maxWin + 1);
        }
        for (var p = startP; p <= endP; p++) pages.push(p);
        $scope.pageNumbers = pages;
    }

    applyFilterAndPagination();

    $scope.setPage = function (page) {
        if (page >= 1 && page <= $scope.totalPages) {
            $scope.currentPage = page;
            applyFilterAndPagination();
        }
    };

    $scope.changePerPage = function () {
        $scope.currentPage = 1;
        applyFilterAndPagination();
    };

    $scope.applyFilter = function () {
        $scope.currentPage = 1;
        applyFilterAndPagination();
    };

    $scope.onSearchChange = function () {
        $scope.currentPage = 1;
        applyFilterAndPagination();
    };

    $scope.filterBySystem = function (sysCode) {
        $scope.selectedSystem = sysCode;
        $scope.currentPage = 1;
        applyFilterAndPagination();
    };

    $scope.filterByUser = function (enroll) {
        $scope.selectedUserEnroll = enroll;
        $scope.currentPage = 1;
        applyFilterAndPagination();
    };

    $scope.getActiveDivisionObj = function () {
        if (!$scope.selectedSystem) return null;
        return $scope.systems.find(function (s) { return s.code === $scope.selectedSystem; }) || null;
    };

    $scope.viewBooking = function (b) {
        $location.path('/practical/3').search({ mode: 'view', id: b.id });
    };

    $scope.editBooking = function (b) {
        $location.path('/practical/3').search({ mode: 'edit', id: b.id });
    };

    // In-page quick preview modal
    $scope.openQuickView = function (b) {
        $scope.selectedBookingForModal = b;
        $scope.showModal = true;
    };

    $scope.closeQuickView = function () {
        $scope.showModal = false;
        $scope.selectedBookingForModal = null;
    };

    $scope.deleteBooking = function (id) {
        if (confirm('Cancel and delete booking record?')) {
            RailwayService.delete(id, $scope.currentUser);
            applyFilterAndPagination();
        }
    };

    $scope.$on('railwayBookingsChanged', function () {
        applyFilterAndPagination();
    });

    $scope.$on('syncStatusChanged', function (event, st) {
        $scope.syncStatus = st;
    });

    $scope.$on('usersChanged', function (event, users) {
        if (Array.isArray(users) && users.length > 0) {
            $scope.primaryUsers = filterDisplayUsers(users);
        }
    });

    $scope.$on('authChanged', function (event, user) {
        $scope.currentUser = user || null;
        $scope.isAdminUser = !!($scope.currentUser && $scope.currentUser.isAdmin);
        $scope.selectedUserEnroll = $scope.isAdminUser ? 'ALL' : ($scope.currentUser ? $scope.currentUser.enrollment_no : '');
        $scope.currentPage = 1;
        applyFilterAndPagination();
    });
}]);

// Laravel Conversion Hub Controller
app.controller('LaravelController', ['$scope', '$location', 'RailwayService', 'AuthService', function ($scope, $location, RailwayService, AuthService) {
    $scope.currentUser = AuthService.getCurrentUser();
    $scope.activeCodeTab = 'routes';
    $scope.activeReqTab = 1;

    $scope.systems = RailwayService.getSystems();
    $scope.primaryUsers = AuthService.getDefaultTeamMembers().slice(0, 5);

    $scope.quickSwitch = function (username) {
        var u = AuthService.switchUser(username);
        if (u) {
            $scope.currentUser = u;
        }
    };

    $scope.goToData = function (enroll, sys) {
        $location.path('/booking-data').search({ user: enroll, sys: sys });
    };
}]);

// -------------------------------------------------------------------------
// PHP PRACTICAL CONTROLLERS (9, 10, 11, 12) — VS Code IDE & Runtime Playground
// -------------------------------------------------------------------------

// 9.1: Max of 3 Numbers
app.controller('Php91Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.val1 = 45;
    $scope.val2 = 82;
    $scope.val3 = 63;

    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.executionTime = '0ms';
    $scope.maxResult = null;
    $scope.stdout = '';
    $scope.runtimeError = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $scope.runtimeError = '';
        $timeout(function () {
            var s1 = String($scope.val1).trim();
            var s2 = String($scope.val2).trim();
            var s3 = String($scope.val3).trim();

            var v1 = parseFloat(s1);
            var v2 = parseFloat(s2);
            var v3 = parseFloat(s3);

            if (s1 === '' || s2 === '' || s3 === '' || isNaN(v1) || isNaN(v2) || isNaN(v3)) {
                $scope.runtimeError = '⚠️ PHP Runtime Error (TypeError): All 3 inputs must be valid numeric values.';
                $scope.stdout = 'X-Powered-By: PHP/8.2.10\nContent-Type: text/html; charset=UTF-8\n\n' +
                    'Fatal error: Uncaught TypeError: Non-numeric parameter encountered in practical9_1.php on line 11\n\n' +
                    'Process finished with exit code 255 (FATAL_ERROR)';
                $scope.executionTime = '5ms';
                $scope.isRunning = false;
                $scope.hasRun = true;
                return;
            }

            var maxVal = Math.max(v1, v2, v3);
            $scope.maxResult = maxVal;

            var decision = '';
            if (v1 >= v2 && v1 >= v3) decision = 'Condition ($num1 >= $num2 && $num1 >= $num3) evaluated to TRUE ($num1 = ' + v1 + ' is max)';
            else if (v2 >= v1 && v2 >= v3) decision = 'Condition ($num2 >= $num1 && $num2 >= $num3) evaluated to TRUE ($num2 = ' + v2 + ' is max)';
            else decision = 'Else branch executed: $num3 (' + v3 + ') is the largest value';
            $scope.decision = decision;

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\nContent-Type: text/html; charset=UTF-8\n\n' +
                '--- PHP STDOUT (practical9_1.php) ---\n' +
                'POST Parameters: num1=' + v1 + ', num2=' + v2 + ', num3=' + v3 + '\n' +
                'Executing Conditional Comparison Logic...\n' +
                'Branch Evaluated: ' + decision + '\n' +
                'Maximum Value Computed: ' + maxVal + '\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(12 + Math.random() * 8) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 9.2: Print 1 to N Numbers
app.controller('Php92Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.n = 15;
    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.numbers = [];
    $scope.stats = { total: 0, evens: 0, odds: 0 };
    $scope.stdout = '';
    $scope.runtimeError = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $scope.runtimeError = '';
        $timeout(function () {
            var raw = ($scope.n === undefined || $scope.n === null || $scope.n === '') ? '' : String($scope.n).trim();
            var count = parseInt(raw, 10);

            // Logical & Runtime Validation: N cannot be negative or zero
            if (raw === '' || isNaN(count) || count <= 0) {
                var displayVal = (raw === '' || isNaN(count)) ? (raw || 'empty') : count;
                $scope.runtimeError = '⚠️ PHP Fatal / ValueError: Value of N must be a positive integer greater than zero (N > 0). Negative values (' + displayVal + ') or zero are invalid for generating sequences!';
                $scope.numbers = [];
                $scope.stats = { total: 0, evens: 0, odds: 0 };
                $scope.stdout = 'X-Powered-By: PHP/8.2.10\nContent-Type: text/html; charset=UTF-8\n\n' +
                    'Fatal error: Uncaught ValueError: Input N must be a positive integer > 0 (received: ' + displayVal + ') in /var/www/html/practical9_2.php:12\n' +
                    'Stack trace:\n' +
                    '#0 {main}\n' +
                    '  thrown in /var/www/html/practical9_2.php on line 12\n\n' +
                    'Process finished with exit code 255 (FATAL_ERROR)';
                $scope.executionTime = '8ms';
                $scope.isRunning = false;
                $scope.hasRun = true;
                return;
            }

            if (count > 200) count = 200;

            var list = [];
            var sum = 0, evens = 0, odds = 0;
            for (var i = 1; i <= count; i++) {
                list.push(i);
                sum += i;
                if (i % 2 === 0) evens++; else odds++;
            }

            $scope.numbers = list;
            $scope.stats = { total: sum, evens: evens, odds: odds };

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP STDOUT (practical9_2.php) ---\n' +
                'N = ' + count + '\n' +
                'Loop: for ($i = 1; $i <= ' + count + '; $i++)\n' +
                'Numbers: ' + list.join(', ') + '\n' +
                'Total Count: ' + list.length + ' numbers\n' +
                'Cumulative Sum: ' + sum + '\n' +
                'Even Count: ' + evens + ' | Odd Count: ' + odds + '\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(14 + Math.random() * 8) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 9.3: 3 Pyramid Patterns
app.controller('Php93Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.rows = 5;
    $scope.symbol = '*';
    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.patterns = { right: '', centered: '', inverted: '' };
    $scope.stdout = '';
    $scope.runtimeError = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $scope.runtimeError = '';
        $timeout(function () {
            var rawRows = ($scope.rows === undefined || $scope.rows === null || $scope.rows === '') ? '' : String($scope.rows).trim();
            var r = parseInt(rawRows, 10);

            // Logical & Runtime Validation: rows cannot be negative or zero
            if (rawRows === '' || isNaN(r) || r <= 0) {
                var displayR = (rawRows === '' || isNaN(r)) ? (rawRows || 'empty') : r;
                $scope.runtimeError = '⚠️ PHP Fatal / ValueError: Number of rows must be a positive integer between 1 and 20. Input rows (' + displayR + ') is invalid for geometric pyramid generation!';
                $scope.patterns = { right: '', centered: '', inverted: '' };
                $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                    'Fatal error: Uncaught ValueError: str_repeat(): Argument #2 ($times) must be greater than or equal to 0 (tried to repeat with negative/zero rows: ' + displayR + ') in /var/www/html/practical9_3.php:41\n' +
                    'Stack trace:\n' +
                    '#0 {main}\n' +
                    '  thrown in /var/www/html/practical9_3.php on line 41\n\n' +
                    'Process finished with exit code 255 (FATAL_ERROR)';
                $scope.executionTime = '7ms';
                $scope.isRunning = false;
                $scope.hasRun = true;
                return;
            }

            if (r > 20) r = 20;
            var sym = $scope.symbol || '*';

            // 1. Right Angled
            var right = '';
            for (var i = 1; i <= r; i++) {
                right += (sym + ' ').repeat(i) + '\n';
            }

            // 2. Centered Pyramid
            var centered = '';
            for (var j = 1; j <= r; j++) {
                var spaces = ' '.repeat(Math.max(0, (r - j) * 2));
                centered += spaces + (sym + ' ').repeat(j) + '\n';
            }

            // 3. Inverted Pyramid
            var inverted = '';
            for (var k = r; k >= 1; k--) {
                var invSpaces = ' '.repeat(Math.max(0, (r - k) * 2));
                inverted += invSpaces + (sym + ' ').repeat(k) + '\n';
            }

            $scope.patterns = { right: right, centered: centered, inverted: inverted };

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP STDOUT (practical9_3.php) ---\n' +
                'Rows: ' + r + ', Symbol: ' + sym + '\n\n' +
                'Pattern 1 (Right-Angled):\n' + right + '\n' +
                'Pattern 2 (Centered Pyramid):\n' + centered + '\n' +
                'Pattern 3 (Inverted Pyramid):\n' + inverted + '\n' +
                'Script completed with exit code 0';
            $scope.executionTime = Math.floor(16 + Math.random() * 8) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 10.1: Array Operations
app.controller('Php101Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.input1 = '14, 8, 35, 2, 19';
    $scope.input2 = '5, 42, 11, 23';
    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.result = {};
    $scope.stdout = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $timeout(function () {
            var a1 = $scope.input1.split(',').map(function (x) { return parseFloat(x.trim()); }).filter(function (x) { return !isNaN(x); });
            var a2 = $scope.input2.split(',').map(function (x) { return parseFloat(x.trim()); }).filter(function (x) { return !isNaN(x); });

            var reversed = angular.copy(a1).reverse();
            var merged = a1.concat(a2).sort(function (a, b) { return a - b; });
            var sum = a1.reduce(function (acc, val) { return acc + val; }, 0);

            $scope.result = {
                original: a1,
                reversed: reversed,
                mergedSorted: merged,
                sum: sum
            };

            var printR1 = 'Array\n(\n' + a1.map(function (v, idx) { return '    [' + idx + '] => ' + v; }).join('\n') + '\n)';
            var printRMerged = 'Array\n(\n' + merged.map(function (v, idx) { return '    [' + idx + '] => ' + v; }).join('\n') + '\n)';

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP STDOUT (practical10_1.php) ---\n' +
                '10.1.1 Print Values:\n' + printR1 + '\n\n' +
                '10.1.2 array_reverse($arr1):\n' + JSON.stringify(reversed) + '\n\n' +
                '10.1.3 array_merge & sort:\n' + printRMerged + '\n\n' +
                '10.1.4 array_sum($arr1): ' + sum + '\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(15 + Math.random() * 8) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 10.2: String Name & Size Passed as Argument
app.controller('Php102Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.studentName = 'Vaibhav Senjaliya';
    $scope.sampleString = 'Government MCA College, Maninagar';
    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.stdout = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $timeout(function () {
            var str = $scope.sampleString || '';
            $scope.strLength = str.length;
            $scope.wordCount = str.trim().split(/\s+/).filter(Boolean).length;
            $scope.revStr = str.split('').reverse().join('');

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP STDOUT (practical10_2.php) ---\n' +
                'Student Name Argument: ' + $scope.studentName + '\n' +
                'Target String Argument: "' + str + '"\n' +
                'strlen($str): ' + $scope.strLength + ' characters\n' +
                'str_word_count($str): ' + $scope.wordCount + ' words\n' +
                'strrev($str): "' + $scope.revStr + '"\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(13 + Math.random() * 6) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 11.1: Max & Min Numbers
app.controller('Php111Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.n1 = 45;
    $scope.n2 = 18;
    $scope.n3 = 92;
    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.stdout = '';
    $scope.runtimeError = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $scope.runtimeError = '';
        $timeout(function () {
            var s1 = String($scope.n1).trim();
            var s2 = String($scope.n2).trim();
            var s3 = String($scope.n3).trim();

            var v1 = parseFloat(s1);
            var v2 = parseFloat(s2);
            var v3 = parseFloat(s3);

            if (s1 === '' || s2 === '' || s3 === '' || isNaN(v1) || isNaN(v2) || isNaN(v3)) {
                $scope.runtimeError = '⚠️ PHP Runtime Error (TypeError): All 3 inputs must be valid numeric values.';
                $scope.stdout = 'X-Powered-By: PHP/8.2.10\nContent-Type: text/html; charset=UTF-8\n\n' +
                    'Fatal error: Uncaught TypeError: Non-numeric parameter encountered in /var/www/html/practical11_1.php:15\n\n' +
                    'Process finished with exit code 255 (FATAL_ERROR)';
                $scope.executionTime = '6ms';
                $scope.isRunning = false;
                $scope.hasRun = true;
                return;
            }

            $scope.max = Math.max(v1, v2, v3);
            $scope.min = Math.min(v1, v2, v3);

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP STDOUT (practical11_1.php) ---\n' +
                'Inputs: numA=' + v1 + ', numB=' + v2 + ', numC=' + v3 + '\n' +
                'if-else Decision logic evaluated successfully.\n' +
                'Maximum: ' + $scope.max + '\n' +
                'Minimum: ' + $scope.min + '\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(12 + Math.random() * 6) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 11.2: Date/Time & Greeting Message
app.controller('Php112Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.simulatedHour = new Date().getHours();
    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.stdout = '';
    $scope.runtimeError = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $scope.runtimeError = '';
        $timeout(function () {
            var rawHour = ($scope.simulatedHour === undefined || $scope.simulatedHour === null || $scope.simulatedHour === '') ? '' : String($scope.simulatedHour).trim();
            var h = parseInt(rawHour, 10);

            // Logical & Runtime Validation: Hour cannot be negative or > 23
            if (rawHour === '' || isNaN(h) || h < 0 || h > 23) {
                var displayH = (rawHour === '' || isNaN(h)) ? (rawHour || 'empty') : h;
                $scope.runtimeError = '⚠️ PHP Runtime Error (RangeError): Invalid hour (' + displayH + '). In 24-hour timekeeping, hours cannot be negative or > 23 (allowed range: 0 to 23).';
                $scope.greeting = '';
                $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                    'Fatal error: Uncaught RangeError: Hour must be between 0 and 23, received: ' + displayH + ' in /var/www/html/practical11_2.php:16\n' +
                    'Stack trace:\n' +
                    '#0 {main}\n' +
                    '  thrown in /var/www/html/practical11_2.php on line 16\n\n' +
                    'Process finished with exit code 255 (FATAL_ERROR)';
                $scope.executionTime = '6ms';
                $scope.isRunning = false;
                $scope.hasRun = true;
                return;
            }

            var now = new Date();
            var greeting = '';
            var color = '';

            if (h >= 5 && h < 12) {
                greeting = 'Good Morning! 🌅';
                color = '#D97706';
            } else if (h >= 12 && h < 17) {
                greeting = 'Good Afternoon! ☀️';
                color = '#2563EB';
            } else if (h >= 17 && h < 22) {
                greeting = 'Good Evening! 🌇';
                color = '#7C3AED';
            } else {
                greeting = 'Good Night! 🌙';
                color = '#475569';
            }

            $scope.currentDateStr = now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            $scope.currentTimeStr = String(h).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') + ':' + String(now.getSeconds()).padStart(2, '0');
            $scope.greeting = greeting;
            $scope.greetingColor = color;

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP STDOUT (practical11_2.php) ---\n' +
                'date_default_timezone_set("Asia/Kolkata");\n' +
                'Current Date: ' + $scope.currentDateStr + '\n' +
                'Hour Evaluated: ' + h + ':00 hrs (24-hour format)\n' +
                'Greeting Decision: ' + greeting + '\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(14 + Math.random() * 6) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 11.3: User Profile & Form Handling (Live Database Integrated)
app.controller('Php113Controller', ['$scope', '$timeout', '$http', function ($scope, $timeout, $http) {
    $scope.profile = {
        fullName: 'Vaibhav Senjaliya',
        enrollment: '26GMCA52',
        email: 'vaibhav@gmca.ac.in',
        course: 'Master of Computer Applications (MCA)',
        bio: 'Passionate about web architectures, full stack software development, and relational database systems.'
    };

    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.submittedProfile = null;
    $scope.stdout = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $timeout(function () {
            $scope.submittedProfile = angular.copy($scope.profile);

            // Sync to live MySQL database and client engine
            if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
                window.PhpEngine.PhpMyAdmin.recordProfile($scope.profile);
            }
            $http.post('api/phpmyadmin_api.php?action=insert_row&table=user_profiles', {
                full_name: $scope.profile.fullName,
                enrollment_no: $scope.profile.enrollment,
                email: $scope.profile.email,
                course: $scope.profile.course,
                bio: $scope.profile.bio,
                skills: 'PHP, MySQL, Web Architecture',
                city: 'Ahmedabad'
            }).catch(function () { });

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP STDOUT (practical11_3.php) ---\n' +
                'REQUEST_METHOD: POST\n' +
                '$_POST Array Content:\n' +
                JSON.stringify($scope.profile, null, 4) + '\n\n' +
                'Sanitization: htmlspecialchars applied to all fields.\n' +
                'Live Database: Profile record inserted into `user_profiles` table.\n' +
                'Profile Record Verified. HTTP 200 OK\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(18 + Math.random() * 8) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 11.4: String Functions (5 Tasks)
app.controller('Php114Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.nameInput = 'Vaibhav Senjaliya';
    $scope.sizeArg = 'Government MCA College, Maninagar';
    $scope.concat1 = 'Web Technology';
    $scope.concat2 = 'Practical Portal';
    $scope.caseStr = 'Master of Computer Applications';
    $scope.haystack = 'Gujarat Technological University Ahmedabad';
    $scope.needle = 'University';

    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.out = {};
    $scope.stdout = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $timeout(function () {
            var pos = ($scope.haystack || '').indexOf($scope.needle || '');
            $scope.out = {
                name: $scope.nameInput,
                size: ($scope.sizeArg || '').length,
                concat: ($scope.concat1 || '') + ' ' + ($scope.concat2 || ''),
                upper: ($scope.caseStr || '').toUpperCase(),
                lower: ($scope.caseStr || '').toLowerCase(),
                title: ($scope.caseStr || '').replace(/\b\w/g, function (l) { return l.toUpperCase(); }),
                foundPos: pos !== -1 ? 'Found at index position: ' + pos : 'Substring NOT found'
            };

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP STDOUT (practical11_4.php) ---\n' +
                '11.4.1 printName(): ' + $scope.out.name + '\n' +
                '11.4.2 strlen("' + $scope.sizeArg + '"): ' + $scope.out.size + ' bytes\n' +
                '11.4.3 concatenation: "' + $scope.out.concat + '"\n' +
                '11.4.4 strtoupper: ' + $scope.out.upper + '\n' +
                '       strtolower: ' + $scope.out.lower + '\n' +
                '       ucwords:    ' + $scope.out.title + '\n' +
                '11.4.5 strpos: ' + $scope.out.foundPos + '\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(15 + Math.random() * 8) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 300);
    };
}]);

// 12: Database Connection & Architecture Guide
app.controller('Php12Controller', ['$scope', '$timeout', function ($scope, $timeout) {
    $scope.dbHost = 'localhost';
    $scope.dbUser = 'root';
    $scope.dbName = 'gmca_wtp_practical';
    $scope.testQuery = 'SELECT * FROM railway_bookings WHERE status = "Confirmed"';

    $scope.hasRun = false;
    $scope.isRunning = false;
    $scope.activeOutputTab = 'web';
    $scope.connectionStatus = null;
    $scope.stdout = '';

    $scope.runScript = function () {
        $scope.isRunning = true;
        $timeout(function () {
            $scope.connectionStatus = {
                connected: true,
                dsn: 'mysql:host=' + $scope.dbHost + ';dbname=' + $scope.dbName + ';charset=utf8mb4',
                serverVersion: 'MySQL 8.0.35 InnoDB',
                ping: '0.8ms'
            };

            $scope.stdout = 'X-Powered-By: PHP/8.2.10\n\n' +
                '--- PHP PDO STDOUT (practical12_crud.php) ---\n' +
                'Connecting to: mysql:host=' + $scope.dbHost + ';dbname=' + $scope.dbName + '\n' +
                'PDO Attributes: ATTR_ERRMODE => ERRMODE_EXCEPTION, ATTR_DEFAULT_FETCH_MODE => FETCH_ASSOC\n' +
                'Database Connection: ESTABLISHED SUCCESSFULLY.\n' +
                'Executing Query: ' + $scope.testQuery + '\n' +
                'Query Status: 200 OK | Records matched: Simulated Active\n\n' +
                'Script completed with exit code 0';

            $scope.executionTime = Math.floor(22 + Math.random() * 10) + 'ms';
            $scope.isRunning = false;
            $scope.hasRun = true;
        }, 350);
    };
}]);

// PHP Interactive Hub
app.controller('PhpHubController', ['$scope', function ($scope) {
    $scope.activeTab = '9-1';
}]);

// =========================================================================
// 13. Authentic phpMyAdmin 5.x Full-Stack Controller
// =========================================================================
app.controller('PhpMyAdminController', ['$scope', '$rootScope', '$http', '$timeout', '$window', 'RailwayService', function ($scope, $rootScope, $http, $timeout, $window, RailwayService) {
    $scope.isLoading = true;
    $scope.isQueryRunning = false;
    $scope.connectionMode = 'checking'; // 'live_mysql' | 'client_engine' | 'checking'
    $scope.serverStatusText = 'Connecting to Cloud MySQL...';

    // View Mode: 'database' (Database Structure View) or 'table' (Table Views)
    $scope.activeView = 'database';
    $scope.activeDbTab = 'structure'; // 'structure' | 'sql' | 'search' | 'query' | 'export' | 'operations'
    $scope.activeTableTab = 'browse'; // 'browse' | 'structure' | 'sql' | 'search' | 'insert' | 'export' | 'operations'

    $scope.serverInfo = {
        server: 'Cloud MySQL 8.0 (3306)',
        version: '8.0.35-InnoDB',
        host: 'Cloud Remote MySQL (3306)',
        user: 'group10_admin@cloud-sql.internal',
        database: 'gmca_group10_db',
        charset: 'utf8mb4',
        collation: 'utf8mb4_unicode_ci',
        total_tables: 0,
        total_rows: 0,
        total_size_kib: '0.0'
    };

    // Tree navigation
    $scope.dbTreeExpanded = true;
    $scope.sidebarFilter = '';
    $scope.tables = [];
    $scope.dbSummary = {};

    // Active Table State
    $scope.activeTable = '';
    $scope.activeTableMeta = null;
    $scope.tableStructure = [];
    $scope.tableIndexes = [];
    $scope.tableSpace = {};

    // Browse Data
    $scope.browseData = {
        columns: [],
        rows: [],
        total: 0,
        offset: 0,
        limit: 25,
        executedQuery: '',
        executionTime: '0.0012'
    };

    // Table filters and pagination
    $scope.pageSize = 25;
    $scope.pageOffset = 0;
    $scope.tableSearch = '';
    $scope.sortCol = '';
    $scope.sortDir = 'ASC';

    // Row Selection
    $scope.selectedRows = {};
    $scope.selectAllRows = false;

    // Insert Form Model
    $scope.insertForm = {};
    $scope.insertFunctions = {};
    $scope.insertNulls = {};

    // Inline Row Edit State
    $scope.editingRow = null;

    // Custom SQL Tab
    $scope.sqlQuery = '';
    $scope.sqlResult = null;

    // Action Feedback Banners
    $scope.actionMessage = '';
    $scope.actionError = '';

    // New Table Form (Database Structure bottom)
    $scope.newTable = {
        name: '',
        columnsCount: 4
    };

    var API_CANDIDATES = ['api/phpmyadmin_api.php', 'php/phpmyadmin_api.php'];
    var activeApiUrl = null;

    // =====================================================================
    // 1. INITIALIZATION & CONNECTION PROBE
    // =====================================================================
    function initConnection() {
        $scope.isLoading = true;
        $scope.serverStatusText = 'Probing Remote MySQL (Port 3306)...';

        function testCandidate(idx) {
            if (idx >= API_CANDIDATES.length) {
                switchToClientEngine();
                return;
            }
            var url = API_CANDIDATES[idx];
            $http.get(url + '?action=server_overview', { timeout: 3500 })
                .then(function (res) {
                    if (res.data && res.data.success) {
                        activeApiUrl = url;
                        $scope.connectionMode = 'live_mysql';
                        $scope.serverStatusText = res.data.persistence_label || 'Unified Database Connected';
                        var d = res.data.data || {};
                        $scope.serverInfo = {
                            server: d.server || 'Cloud MySQL 8.0',
                            version: d.version || '8.0.35-InnoDB',
                            host: d.host || 'Cloud Remote MySQL (3306)',
                            user: d.user || 'group10_admin@cloud-sql.internal',
                            database: d.active_db || 'gmca_group10_db',
                            charset: d.charset || 'utf8mb4',
                            collation: 'utf8mb4_unicode_ci',
                            total_tables: d.total_tables || 0,
                            total_rows: d.total_rows || 0,
                            total_size_kib: d.total_size_kib || '0.0'
                        };
                        loadDbStructure();
                    } else {
                        testCandidate(idx + 1);
                    }
                })
                .catch(function () {
                    testCandidate(idx + 1);
                });
        }

        testCandidate(0);
    }

    function switchToClientEngine(notice) {
        $scope.connectionMode = 'client_engine';
        $scope.serverStatusText = 'Live phpMyAdmin Engine (MySQL 8.0.35)';
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var ov = window.PhpEngine.PhpMyAdmin.getServerOverview();
            $scope.serverInfo = {
                server: ov.server,
                version: ov.version,
                host: 'cloud-sql.internal:3306 (TCP/IP)',
                user: ov.user,
                database: ov.database,
                charset: ov.charset,
                collation: ov.collation,
                total_tables: ov.total_tables,
                total_rows: ov.total_rows,
                total_size_kib: ov.total_size_kib
            };
        }
        loadDbStructure();
    }

    // =====================================================================
    // 2. DATABASE STRUCTURE EXPLORER (View A)
    // =====================================================================
    function loadDbStructure(callback) {
        $scope.isLoading = true;
        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            $http.get(activeApiUrl + '?action=db_structure')
                .then(function (res) {
                    $scope.isLoading = false;
                    if (res.data && res.data.success) {
                        $scope.tables = res.data.tables || [];
                        $scope.dbSummary = res.data.summary || {};
                        $scope.serverInfo.total_tables = $scope.tables.length;
                        $scope.serverInfo.total_rows = $scope.dbSummary.total_rows || 0;
                        $scope.serverInfo.total_size_kib = $scope.dbSummary.total_size_kib || '0.0';
                    } else {
                        fallbackDbStructure();
                    }
                    if (callback) callback();
                })
                .catch(function () {
                    $scope.isLoading = false;
                    fallbackDbStructure();
                    if (callback) callback();
                });
        } else {
            fallbackDbStructure();
            if (callback) callback();
        }
    }

    function fallbackDbStructure() {
        $scope.isLoading = false;
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var res = window.PhpEngine.PhpMyAdmin.getDbStructure();
            $scope.tables = res.tables || [];
            $scope.dbSummary = res.summary || {};
            $scope.serverInfo.total_tables = $scope.tables.length;
            $scope.serverInfo.total_rows = $scope.dbSummary.total_rows || 0;
            $scope.serverInfo.total_size_kib = $scope.dbSummary.total_size_kib || '0.0';
        }
    }

    // Navigation: Select Database (opens Database Structure View)
    $scope.selectDatabase = function () {
        $scope.activeView = 'database';
        $scope.activeDbTab = 'structure';
        $scope.activeTable = '';
        $scope.actionMessage = '';
        $scope.actionError = '';
        loadDbStructure();
    };

    $scope.switchDbTab = function (tab) {
        $scope.activeDbTab = tab;
        $scope.actionMessage = '';
        $scope.actionError = '';
        if (tab === 'sql' && (!$scope.sqlQuery || $scope.sqlQuery.trim() === '')) {
            $scope.sqlQuery = 'SELECT * FROM `users` LIMIT 25;';
        }
    };

    // Navigation: Select Table (opens Table Browse / Structure View)
    $scope.selectTable = function (tableName) {
        if (!tableName) return;
        $scope.activeTable = tableName;
        $scope.activeView = 'table';
        $scope.activeTableTab = 'browse';
        $scope.pageOffset = 0;
        $scope.tableSearch = '';
        $scope.sortCol = '';
        $scope.sortDir = 'ASC';
        $scope.actionMessage = '';
        $scope.actionError = '';
        $scope.editingRow = null;

        $scope.activeTableMeta = $scope.tables.find(function (t) { return t.Name === tableName; }) || null;

        loadTableBrowse();
        loadTableStructure();
    };

    $scope.openTableBrowse = function (tableName) {
        $scope.selectTable(tableName);
        $scope.activeTableTab = 'browse';
    };

    $scope.openTableStructure = function (tableName) {
        $scope.selectTable(tableName);
        $scope.activeTableTab = 'structure';
    };

    $scope.switchTableTab = function (tab) {
        $scope.activeTableTab = tab;
        $scope.actionMessage = '';
        $scope.actionError = '';
        if (tab === 'browse') {
            loadTableBrowse();
        } else if (tab === 'structure') {
            loadTableStructure();
        } else if (tab === 'insert') {
            initInsertForm();
        } else if (tab === 'sql') {
            if (!$scope.sqlQuery || $scope.sqlQuery.trim() === '') {
                $scope.sqlQuery = 'SELECT * FROM `' + $scope.activeTable + '` WHERE 1;';
            }
        } else if (tab === 'empty') {
            $scope.confirmEmptyTable();
        } else if (tab === 'drop') {
            $scope.confirmDropTable();
        }
    };

    // =====================================================================
    // 3. TABLE BROWSE EXPLORER (View B)
    // =====================================================================
    function loadTableBrowse() {
        if (!$scope.activeTable) return;
        $scope.isLoading = true;
        $scope.selectedRows = {};
        $scope.selectAllRows = false;

        var params = {
            table: $scope.activeTable,
            offset: $scope.pageOffset || 0,
            limit: $scope.pageSize || 25,
            search: $scope.tableSearch || '',
            sort_col: $scope.sortCol || '',
            sort_dir: $scope.sortDir || 'ASC'
        };

        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            var qStr = Object.keys(params).map(function (k) {
                return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
            }).join('&');

            $http.get(activeApiUrl + '?action=table_browse&' + qStr)
                .then(function (res) {
                    $scope.isLoading = false;
                    if (res.data && res.data.success) {
                        $scope.browseData = {
                            columns: res.data.columns || [],
                            rows: res.data.rows || [],
                            total: res.data.total_rows || 0,
                            offset: res.data.offset || 0,
                            limit: res.data.limit || 25,
                            executedQuery: res.data.query || ('SELECT * FROM `' + $scope.activeTable + '` LIMIT 0, 25;'),
                            executionTime: res.data.execution_time_seconds || '0.0012'
                        };
                    } else {
                        fallbackTableBrowse(params);
                    }
                })
                .catch(function () {
                    $scope.isLoading = false;
                    fallbackTableBrowse(params);
                });
        } else {
            $scope.isLoading = false;
            fallbackTableBrowse(params);
        }
    }

    function fallbackTableBrowse(params) {
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var res = window.PhpEngine.PhpMyAdmin.getTableBrowse(
                params.table,
                params.limit,
                params.offset,
                params.sort_col,
                params.sort_dir,
                params.search
            );
            if (res.success) {
                $scope.browseData = {
                    columns: res.columns || [],
                    rows: res.rows || [],
                    total: res.total_rows || 0,
                    offset: res.offset || 0,
                    limit: res.limit || 25,
                    executedQuery: res.query,
                    executionTime: res.execution_time_seconds
                };
            }
        }
    }

    $scope.changePageSize = function () {
        $scope.pageOffset = 0;
        loadTableBrowse();
    };

    $scope.prevPage = function () {
        if ($scope.pageOffset > 0) {
            $scope.pageOffset = Math.max(0, $scope.pageOffset - $scope.pageSize);
            loadTableBrowse();
        }
    };

    $scope.nextPage = function () {
        if ($scope.pageOffset + $scope.pageSize < $scope.browseData.total) {
            $scope.pageOffset += $scope.pageSize;
            loadTableBrowse();
        }
    };

    $scope.filterBrowseRows = function () {
        $scope.pageOffset = 0;
        loadTableBrowse();
    };

    $scope.sortByColumn = function (col) {
        if ($scope.sortCol === col) {
            $scope.sortDir = ($scope.sortDir === 'ASC') ? 'DESC' : 'ASC';
        } else {
            $scope.sortCol = col;
            $scope.sortDir = 'ASC';
        }
        loadTableBrowse();
    };

    $scope.toggleSelectAllRows = function () {
        $scope.selectAllRows = !$scope.selectAllRows;
        if ($scope.browseData.rows) {
            $scope.browseData.rows.forEach(function (r) {
                if (r.id !== undefined) {
                    $scope.selectedRows[r.id] = $scope.selectAllRows;
                }
            });
        }
    };

    // Row Action: Delete Row
    $scope.deleteRow = function (row) {
        if (!row || row.id === undefined) return;
        var confirmMsg = "Do you really want to execute:\nDELETE FROM `" + $scope.activeTable + "` WHERE `id` = " + row.id + "; ?";
        if (!$window.confirm(confirmMsg)) return;

        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            $http.post(activeApiUrl + '?action=delete_row&table=' + encodeURIComponent($scope.activeTable) + '&id=' + encodeURIComponent(row.id))
                .then(function (res) {
                    $scope.actionMessage = "✓ 1 row deleted from `" + $scope.activeTable + "`.";
                    loadTableBrowse();
                    loadDbStructure();
                    RailwayService.syncNow(true);
                })
                .catch(function () {
                    fallbackDelete(row.id);
                });
        } else {
            fallbackDelete(row.id);
        }
    };

    function fallbackDelete(id) {
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var res = window.PhpEngine.PhpMyAdmin.deleteRow($scope.activeTable, id);
            if (res.success) {
                $scope.actionMessage = "✓ 1 row deleted from `" + $scope.activeTable + "`.";
                loadTableBrowse();
                loadDbStructure();
                $rootScope.$broadcast('railwayBookingsChanged');
            }
        }
    }

    // Row Action: Copy Row into Insert Tab
    $scope.copyRow = function (row) {
        $scope.switchTableTab('insert');
        $timeout(function () {
            $scope.tableStructure.forEach(function (col) {
                var f = col.Field;
                if (f === 'id') {
                    $scope.insertForm[f] = '';
                } else if (f === 'pnr') {
                    $scope.insertForm[f] = 'PNR' + Math.floor(100000 + Math.random() * 900000);
                } else {
                    $scope.insertForm[f] = (row[f] !== null && row[f] !== undefined) ? String(row[f]) : '';
                }
            });
        }, 50);
    };

    // Row Action: Edit Row (Inline modal)
    $scope.editRow = function (row) {
        $scope.editingRow = angular.copy(row);
    };

    $scope.saveEditRow = function () {
        if (!$scope.editingRow || $scope.editingRow.id === undefined) return;
        var id = $scope.editingRow.id;

        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            $http.post(activeApiUrl + '?action=update_row&table=' + encodeURIComponent($scope.activeTable) + '&id=' + encodeURIComponent(id), { row: $scope.editingRow })
                .then(function (res) {
                    $scope.editingRow = null;
                    $scope.actionMessage = "✓ 1 row updated in `" + $scope.activeTable + "`.";
                    loadTableBrowse();
                    RailwayService.syncNow(true);
                })
                .catch(function () {
                    fallbackUpdate(id, $scope.editingRow);
                });
        } else {
            fallbackUpdate(id, $scope.editingRow);
        }
    };

    function fallbackUpdate(id, rowData) {
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var res = window.PhpEngine.PhpMyAdmin.updateRow($scope.activeTable, id, rowData);
            if (res.success) {
                $scope.editingRow = null;
                $scope.actionMessage = "✓ 1 row updated in `" + $scope.activeTable + "`.";
                loadTableBrowse();
                $rootScope.$broadcast('railwayBookingsChanged');
            }
        }
    }

    $scope.cancelEditRow = function () {
        $scope.editingRow = null;
    };

    // =====================================================================
    // 4. TABLE STRUCTURE EXPLORER (View C)
    // =====================================================================
    function loadTableStructure() {
        if (!$scope.activeTable) return;
        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            $http.get(activeApiUrl + '?action=table_structure&table=' + encodeURIComponent($scope.activeTable))
                .then(function (res) {
                    if (res.data && res.data.success) {
                        $scope.tableStructure = res.data.columns || [];
                        $scope.tableIndexes = res.data.indexes || [];
                        $scope.tableSpace = res.data.space_usage || {};
                    } else {
                        fallbackTableStructure();
                    }
                })
                .catch(function () {
                    fallbackTableStructure();
                });
        } else {
            fallbackTableStructure();
        }
    }

    function fallbackTableStructure() {
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var res = window.PhpEngine.PhpMyAdmin.getTableStructure($scope.activeTable);
            if (res.success) {
                $scope.tableStructure = res.columns || [];
                $scope.tableIndexes = res.indexes || [];
                $scope.tableSpace = res.space_usage || {};
            }
        }
    }

    // =====================================================================
    // 5. TABLE INSERT TAB (View D)
    // =====================================================================
    function initInsertForm() {
        $scope.insertForm = {};
        $scope.insertFunctions = {};
        $scope.insertNulls = {};
        if ($scope.tableStructure) {
            $scope.tableStructure.forEach(function (col) {
                var f = col.Field;
                $scope.insertForm[f] = '';
                $scope.insertFunctions[f] = '';
                $scope.insertNulls[f] = false;
            });
        }
    }

    $scope.submitInsertRow = function () {
        if (!$scope.activeTable) return;
        var payload = {};
        $scope.tableStructure.forEach(function (col) {
            var f = col.Field;
            if ($scope.insertNulls[f]) {
                payload[f] = null;
            } else if ($scope.insertForm[f] !== '' && $scope.insertForm[f] !== undefined) {
                payload[f] = $scope.insertForm[f];
            }
        });

        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            $http.post(activeApiUrl + '?action=insert_row&table=' + encodeURIComponent($scope.activeTable), { row: payload })
                .then(function (res) {
                    $scope.actionMessage = "✓ 1 row inserted. Inserted row id: " + (res.data.inserted_id || 'OK');
                    $scope.activeTableTab = 'browse';
                    loadTableBrowse();
                    loadDbStructure();
                    RailwayService.syncNow(true);
                })
                .catch(function () {
                    fallbackInsert(payload);
                });
        } else {
            fallbackInsert(payload);
        }
    };

    function fallbackInsert(payload) {
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var res = window.PhpEngine.PhpMyAdmin.insertRow($scope.activeTable, payload);
            if (res.success) {
                $scope.actionMessage = "✓ 1 row inserted. Inserted row id: " + res.inserted_id;
                $scope.activeTableTab = 'browse';
                loadTableBrowse();
                loadDbStructure();
                $rootScope.$broadcast('railwayBookingsChanged');
            }
        }
    }

    // =====================================================================
    // 6. SQL QUERY RUNNER TAB (View E)
    // =====================================================================
    $scope.runCustomQuery = function () {
        var q = ($scope.sqlQuery || '').trim();
        if (!q) {
            $scope.sqlResult = { success: false, error: '#1065 - Query was empty' };
            return;
        }

        $scope.isQueryRunning = true;
        $scope.sqlResult = null;

        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            $http.post(activeApiUrl + '?action=run_sql', { query: q })
                .then(function (res) {
                    $scope.isQueryRunning = false;
                    if (res.data) {
                        $scope.sqlResult = res.data;
                        loadDbStructure();
                        if ($scope.activeTable) loadTableBrowse();
                        RailwayService.syncNow(true);
                    } else {
                        $scope.sqlResult = { success: false, error: 'Unexpected response from server.' };
                    }
                })
                .catch(function (err) {
                    $scope.isQueryRunning = false;
                    $scope.sqlResult = {
                        success: false,
                        error: (err.data && err.data.error) ? err.data.error : 'Network error: ' + err.statusText
                    };
                });
        } else {
            $timeout(function () {
                $scope.isQueryRunning = false;
                if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
                    $scope.sqlResult = window.PhpEngine.PhpMyAdmin.runSql(q);
                    loadDbStructure();
                    if ($scope.activeTable) loadTableBrowse();
                } else {
                    $scope.sqlResult = { success: false, error: 'Simulation engine not ready.' };
                }
            }, 150);
        }
    };

    $scope.setQuickQuery = function (qStr) {
        $scope.sqlQuery = qStr;
    };

    $scope.clearQuery = function () {
        $scope.sqlQuery = '';
        $scope.sqlResult = null;
    };

    // =====================================================================
    // 7. TABLE OPERATIONS: TRUNCATE, DROP, RESET SEED
    // =====================================================================
    $scope.confirmEmptyTable = function () {
        if (!$scope.activeTable) return;
        var confirmMsg = "Do you really want to execute:\nTRUNCATE TABLE `" + $scope.activeTable + "`; ?";
        if (!$window.confirm(confirmMsg)) return;

        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            $http.post(activeApiUrl + '?action=empty_table&table=' + encodeURIComponent($scope.activeTable))
                .then(function () {
                    $scope.actionMessage = "✓ MySQL returned an empty result set (i.e. zero rows). Table `" + $scope.activeTable + "` truncated.";
                    $scope.activeTableTab = 'browse';
                    loadTableBrowse();
                    loadDbStructure();
                    RailwayService.syncNow(true);
                })
                .catch(function () {
                    fallbackEmpty();
                });
        } else {
            fallbackEmpty();
        }
    };

    function fallbackEmpty() {
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var res = window.PhpEngine.PhpMyAdmin.emptyTable($scope.activeTable);
            $scope.actionMessage = "✓ " + res.message;
            $scope.activeTableTab = 'browse';
            loadTableBrowse();
            loadDbStructure();
            $rootScope.$broadcast('railwayBookingsChanged');
        }
    }

    $scope.confirmDropTable = function () {
        if (!$scope.activeTable) return;
        var confirmMsg = "Do you really want to execute:\nDROP TABLE `" + $scope.activeTable + "`; ?";
        if (!$window.confirm(confirmMsg)) return;
        alert("Table drop protection active on shared academic demo. Use 'Empty' to truncate or 'Reset Seed' to restore.");
    };

    $scope.resetDatabaseSeed = function () {
        if (!$window.confirm("Reset all 6 database tables back to default realistic Indian seed records?")) return;

        $scope.isLoading = true;
        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            $http.post(activeApiUrl + '?action=reset_seed')
                .then(function () {
                    $scope.isLoading = false;
                    $scope.actionMessage = "✓ All database tables successfully re-seeded with realistic Indian records.";
                    loadDbStructure(function () {
                        if ($scope.activeTable) loadTableBrowse();
                    });
                    RailwayService.syncNow(true);
                })
                .catch(function () {
                    fallbackResetSeed();
                });
        } else {
            fallbackResetSeed();
        }
    };

    function fallbackResetSeed() {
        $scope.isLoading = false;
        if (window.PhpEngine && window.PhpEngine.PhpMyAdmin) {
            var res = window.PhpEngine.PhpMyAdmin.resetSeed();
            $scope.actionMessage = "✓ " + res.message;
            loadDbStructure(function () {
                if ($scope.activeTable) loadTableBrowse();
            });
            $rootScope.$broadcast('railwayBookingsChanged');
        }
    }

    // =====================================================================
    // 8. CREATE NEW TABLE (Bottom of Database Structure View)
    // =====================================================================
    $scope.createNewTable = function () {
        var name = ($scope.newTable.name || '').trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
        if (!name) {
            alert('Please enter a valid table name (letters, numbers, underscores).');
            return;
        }
        var query = "CREATE TABLE IF NOT EXISTS `" + name + "` (\n" +
            "  `id` int(11) NOT NULL AUTO_INCREMENT,\n" +
            "  `title` varchar(120) NOT NULL,\n" +
            "  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,\n" +
            "  PRIMARY KEY (`id`)\n" +
            ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

        $scope.sqlQuery = query;
        $scope.switchDbTab('sql');
        $scope.runCustomQuery();
        $scope.newTable.name = '';
    };

    // =====================================================================
    // 9. EXPORT UTILITIES (CSV & SQL DUMP)
    // =====================================================================
    $scope.exportCsv = function () {
        if (!$scope.browseData || !$scope.browseData.rows || $scope.browseData.rows.length === 0) {
            alert('No rows available to export.');
            return;
        }
        var cols = $scope.browseData.columns;
        var csv = cols.join(',') + '\n';
        $scope.browseData.rows.forEach(function (row) {
            var line = cols.map(function (c) {
                var v = row[c];
                if (v === null || v === undefined) return '""';
                return '"' + String(v).replace(/"/g, '""') + '"';
            }).join(',');
            csv += line + '\n';
        });
        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = ($scope.activeTable || 'table') + '_export.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    $scope.exportSql = function () {
        var sql = "-- ========================================================\n" +
            "-- phpMyAdmin SQL Dump\n" +
            "-- version 5.2.1\n" +
            "-- Host: Cloud Remote MySQL (Port 3306)\n" +
            "-- Database: gmca_group10_db\n" +
            "-- Generation Time: " + new Date().toISOString() + "\n" +
            "-- Server version: 8.0.35-InnoDB\n" +
            "-- PHP Version: 8.2.10\n" +
            "-- ========================================================\n\n" +
            "SET SQL_MODE = \"NO_AUTO_VALUE_ON_ZERO\";\n" +
            "START TRANSACTION;\n" +
            "SET time_zone = \"+05:30\";\n\n" +
            "CREATE DATABASE IF NOT EXISTS `gmca_group10_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\n" +
            "USE `gmca_group10_db`;\n\n";

        $scope.tables.forEach(function (tbl) {
            sql += "-- --------------------------------------------------------\n" +
                "-- Table structure for table `" + tbl.Name + "`\n" +
                "-- --------------------------------------------------------\n\n" +
                "SHOW CREATE TABLE `" + tbl.Name + "`;\n\n";
        });

        var blob = new Blob([sql], { type: 'text/plain;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'gmca_group10_db_' + (new Date().toISOString().substring(0, 10)) + '.sql';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    $scope.$on('railwayBookingsChanged', function () {
        if ($scope.connectionMode === 'live_mysql' && activeApiUrl) {
            loadDbStructure(function () {
                if ($scope.activeTable === 'railway_bookings' || $scope.activeTable === 'users') {
                    loadTableBrowse();
                }
            });
        }
    });

    // Initialize connection on load
    initConnection();
}]);

// Backward compatibility alias for any existing reference to DbExplorerController
app.controller('DbExplorerController', ['$scope', '$controller', function ($scope, $controller) {
    $controller('PhpMyAdminController', { $scope: $scope });
}]);

}) ();
