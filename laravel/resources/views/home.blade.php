@extends('layouts.app')

@section('title', 'Group 10 Hub — Multi-System Railway Portal in Laravel | GMCA')

@section('content')
<div style="display: flex; flex-direction: column; gap: 24px;">

    <!-- Hero / Welcome Banner -->
    <div style="background: linear-gradient(135deg, #000080 0%, #00004d 100%); color: #FFFFFF; border-radius: 12px; padding: 28px 32px; border-left: 8px solid var(--saffron); box-shadow: 0 10px 20px -5px rgba(0, 0, 128, 0.25);">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
            <div style="max-width: 800px;">
                <span class="badge badge-saffron" style="font-size: 11px; margin-bottom: 10px;">
                    {{ __('portal.hero_badge') }}
                </span>
                <h1 style="font-size: 28px; font-weight: 800; margin: 6px 0 10px; color: #FFFFFF;">
                    {{ __('portal.hero_title') }}
                </h1>
                <p style="color: #CBD5E1; font-size: 14.5px; line-height: 1.6;">
                    {{ __('portal.hero_subtitle') }}
                </p>
            </div>

            <div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-end;">
                <a href="{{ route('railway.index') }}" class="btn btn-saffron" style="padding: 10px 22px; font-size: 14px;">
                    <span>🚆</span> {{ __('portal.launch_booking') }}
                </a>
                <a href="{{ route('railway.bookings') }}" class="btn" style="background: rgba(255,255,255,0.15); color: #FFFFFF; border: 1px solid rgba(255,255,255,0.3); padding: 8px 18px; font-size: 13px;">
                    <span>📊</span> {{ __('portal.view_master_bookings') }}
                </a>
            </div>
        </div>
    </div>

    <!-- 6-Point Academic Evaluation Compliance Checklist Card -->
    <div class="card" style="border-top: 4px solid var(--green);">
        <div class="card-header">
            <div class="card-title">
                <span>🎯</span> {{ __('portal.compliance_title') }}
            </div>
            <span class="badge badge-green" style="font-size: 12px;">{{ __('portal.all_criteria_satisfied') }}</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 16px;">
            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px 16px;">
                <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--navy); margin-bottom: 6px;">
                    <span style="color: var(--green); font-size: 16px;">✔</span> {{ __('portal.req1_title') }}
                </div>
                <div style="font-size: 12.5px; color: #475569;">
                    {{ __('portal.req1_desc') }}
                </div>
            </div>

            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px 16px;">
                <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--navy); margin-bottom: 6px;">
                    <span style="color: var(--green); font-size: 16px;">✔</span> {{ __('portal.req2_title') }}
                </div>
                <div style="font-size: 12.5px; color: #475569;">
                    {{ __('portal.req2_desc') }}
                </div>
            </div>

            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px 16px;">
                <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--navy); margin-bottom: 6px;">
                    <span style="color: var(--green); font-size: 16px;">✔</span> {{ __('portal.req3_title') }}
                </div>
                <div style="font-size: 12.5px; color: #475569;">
                    {{ __('portal.req3_desc') }}
                </div>
            </div>

            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px 16px;">
                <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--navy); margin-bottom: 6px;">
                    <span style="color: var(--green); font-size: 16px;">✔</span> {{ __('portal.req4_title') }}
                </div>
                <div style="font-size: 12.5px; color: #475569;">
                    {{ __('portal.req4_desc') }}
                </div>
            </div>

            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px 16px;">
                <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--navy); margin-bottom: 6px;">
                    <span style="color: var(--green); font-size: 16px;">✔</span> {{ __('portal.req5_title') }}
                </div>
                <div style="font-size: 12.5px; color: #475569;">
                    {{ __('portal.req5_desc') }}
                </div>
            </div>

            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px 16px;">
                <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--navy); margin-bottom: 6px;">
                    <span style="color: var(--green); font-size: 16px;">✔</span> {{ __('portal.req6_title') }}
                </div>
                <div style="font-size: 12.5px; color: #475569;">
                    {{ __('portal.req6_desc') }}
                </div>
            </div>
        </div>
    </div>

    <!-- Live Metrics Strip -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
        <div class="card" style="margin-bottom: 0; padding: 18px; border-left: 4px solid var(--navy);">
            <div style="font-size: 12px; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">{{ __('portal.metric_users') }}</div>
            <div style="font-size: 28px; font-weight: 800; color: var(--navy); margin: 4px 0;">{{ $stats['total_users'] }} {{ __('portal.accounts') }}</div>
            <div style="font-size: 12px; color: var(--green-dark);">✔ {{ __('portal.metric_users_sub') }}</div>
        </div>

        <div class="card" style="margin-bottom: 0; padding: 18px; border-left: 4px solid var(--saffron);">
            <div style="font-size: 12px; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">{{ __('portal.metric_systems') }}</div>
            <div style="font-size: 28px; font-weight: 800; color: var(--saffron-dark); margin: 4px 0;">{{ $stats['total_systems'] }} {{ __('portal.systems') }}</div>
            <div style="font-size: 12px; color: #B45309;">✔ {{ __('portal.metric_systems_sub') }}</div>
        </div>

        <div class="card" style="margin-bottom: 0; padding: 18px; border-left: 4px solid var(--green);">
            <div style="font-size: 12px; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">{{ __('portal.metric_bookings') }}</div>
            <div style="font-size: 28px; font-weight: 800; color: var(--green-dark); margin: 4px 0;">{{ number_format($stats['total_bookings']) }} {{ __('portal.entries') }}</div>
            <div style="font-size: 12px; color: var(--green);">✔ {{ __('portal.metric_bookings_sub') }}</div>
        </div>

        <div class="card" style="margin-bottom: 0; padding: 18px; border-left: 4px solid #8B5CF6;">
            <div style="font-size: 12px; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">{{ __('portal.metric_my_tickets') }}</div>
            <div style="font-size: 28px; font-weight: 800; color: #7C3AED; margin: 4px 0;">{{ $stats['user_bookings'] }} {{ __('portal.tickets') }}</div>
            <div style="font-size: 12px; color: #6D28D9;">{{ __('portal.account') }} {{ Auth::user()->username }}</div>
        </div>
    </div>

    <!-- Active Railway System Highlight & System Switcher Bar -->
    <div class="card">
        <div class="card-header">
            <div class="card-title">
                <span>🏢</span> {{ __('portal.active_division_title') }} {{ $activeSystem->name }}
            </div>
            <a href="{{ route('railway.systems') }}" class="btn btn-outline btn-sm">
                {{ __('portal.explore_5_systems') }}
            </a>
        </div>

        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px; align-items: center;">
            <div>
                <p style="color: #475569; font-size: 14px; margin-bottom: 14px;">
                    {{ $activeSystem->description }}
                </p>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; font-size: 13px;">
                    <div style="background: #F1F5F9; padding: 10px 14px; border-radius: 6px;">
                        <span style="color: var(--text-muted); font-size: 11px; display: block;">ZONE & DIVISION</span>
                        <strong>{{ $activeSystem->zone }}</strong> ({{ $activeSystem->code }})
                    </div>
                    <div style="background: #F1F5F9; padding: 10px 14px; border-radius: 6px;">
                        <span style="color: var(--text-muted); font-size: 11px; display: block;">HEADQUARTERS</span>
                        <strong>{{ $activeSystem->headquarters }}</strong>
                    </div>
                    <div style="background: #F1F5F9; padding: 10px 14px; border-radius: 6px;">
                        <span style="color: var(--text-muted); font-size: 11px; display: block;">ASSIGNED STATION MASTER (ADMIN)</span>
                        <strong>{{ $activeSystem->station_master_name }}</strong>
                    </div>
                    <div style="background: #F1F5F9; padding: 10px 14px; border-radius: 6px;">
                        <span style="color: var(--text-muted); font-size: 11px; display: block;">DAILY CAPACITY</span>
                        <strong>{{ number_format($activeSystem->daily_passengers) }} Passengers</strong>
                    </div>
                </div>
            </div>

            <!-- Switch Division Pills -->
            <div style="background: #F8FAFC; border: 1px solid var(--border-color); border-radius: 8px; padding: 16px;">
                <div style="font-size: 12px; font-weight: 700; color: var(--navy); margin-bottom: 10px; text-transform: uppercase;">
                    1-Click Switch Division (Req 6):
                </div>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    @foreach($allSystems as $sys)
                        <a href="{{ route('switch.system', $sys->code) }}" 
                           style="display: flex; justify-content: space-between; align-items: center; padding: 7px 12px; border-radius: 6px; font-size: 12.5px; text-decoration: none; border: 1px solid {{ $sys->code === $activeSystem->code ? 'var(--navy)' : '#CBD5E1' }}; background: {{ $sys->code === $activeSystem->code ? '#EFF6FF' : '#FFFFFF' }}; color: {{ $sys->code === $activeSystem->code ? 'var(--navy)' : '#334155' }}; font-weight: {{ $sys->code === $activeSystem->code ? '700' : '500' }};">
                            <span>🚆 {{ $sys->division }}</span>
                            <span class="badge {{ $sys->code === $activeSystem->code ? 'badge-navy' : 'badge-saffron' }}" style="font-size: 10px;">{{ $sys->bookings_count }} bookings</span>
                        </a>
                    @endforeach
                </div>
            </div>
        </div>
    </div>

    <!-- 5 User Accounts Showcase & 1-Click Switcher (Requirements 2, 3, 5) -->
    <div class="card">
        <div class="card-header">
            <div class="card-title">
                <span>👥</span> {{ __('portal.five_users_title') }}
            </div>
            <span class="badge badge-navy">{{ __('portal.seeded_badge') }}</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
            @foreach($allUsers->take(5) as $u)
                <div style="background: #FFFFFF; border: 1.5px solid {{ Auth::id() === $u->id ? 'var(--navy)' : 'var(--border-color)' }}; border-radius: 10px; padding: 16px; box-shadow: var(--card-shadow); display: flex; flex-direction: column; justify-content: space-between; position: relative;">
                    @if(Auth::id() === $u->id)
                        <span class="badge badge-navy" style="position: absolute; top: 10px; right: 10px; font-size: 10px;">{{ __('portal.active_account') }}</span>
                    @endif

                    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                        <img src="{{ asset($u->avatar) }}" onerror="this.src='{{ asset('images/temp.jpeg') }}'" alt="{{ $u->name }}" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover; border: 2px solid {{ $u->isStationMaster() ? '#F59E0B' : 'var(--navy)' }};">
                        <div>
                            <div style="font-weight: 700; font-size: 14px; color: var(--navy);">{{ $u->name }}</div>
                            <div style="font-size: 11.5px; color: var(--text-muted);">{{ $u->enrollment }} • <code>{{ $u->username }}</code></div>
                        </div>
                    </div>

                    <div style="background: #F8FAFC; border-radius: 6px; padding: 8px 10px; font-size: 12px; margin-bottom: 12px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                            <span style="color: var(--text-muted);">{{ __('portal.role_label') }}</span>
                            <strong>
                                @if($u->isStationMaster())
                                    <span class="badge badge-admin" style="font-size: 10px;">Station Master (Admin)</span>
                                @else
                                    {{ $u->role }}
                                @endif
                            </strong>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">{{ __('portal.ticket_entries') }}</span>
                            <strong style="color: var(--saffron-dark);">{{ $u->railway_bookings_count }} {{ __('portal.records') }}</strong>
                        </div>
                    </div>

                    <div style="display: flex; gap: 8px;">
                        <a href="{{ route('quick.login', $u->username) }}" class="btn {{ Auth::id() === $u->id ? 'btn-outline' : 'btn-primary' }} btn-sm" style="flex: 1;">
                            {{ Auth::id() === $u->id ? __('portal.signed_in_btn') : __('portal.switch_account_btn') }}
                        </a>
                        <a href="{{ route('railway.bookings', ['user_id' => $u->id]) }}" class="btn btn-outline btn-sm" title="View this user's 105 paginated tickets">
                            <span>📄</span>
                        </a>
                    </div>
                </div>
            @endforeach
        </div>
    </div>

    <!-- Practical Catalog & Navigation Matrix -->
    <div class="card">
        <div class="card-header">
            <div class="card-title">
                <span>📚</span> {{ __('portal.practicals_suite_title') }}
            </div>
            <span class="badge badge-blue">{{ __('portal.complete_curriculum') }}</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
            <!-- Practical 1 -->
            <a href="{{ route('practicals.p1') }}" style="text-decoration: none; color: inherit;">
                <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 14px; background: #FFFFFF; transition: all 0.2s ease; height: 100%;" onmouseover="this.style.borderColor='var(--navy)'" onmouseout="this.style.borderColor='var(--border-color)'">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span class="badge badge-navy">Practical 1</span>
                        <span style="font-size: 12px; color: var(--text-muted);">Pure HTML</span>
                    </div>
                    <div style="font-weight: 700; font-size: 14px; color: var(--navy); margin-bottom: 4px;">Institutional Webpage</div>
                    <div style="font-size: 12.5px; color: var(--text-muted);">Government MCA College, Maninagar table-based academic structure and links.</div>
                </div>
            </a>

            <!-- Practical 2 -->
            <a href="{{ route('practicals.p2') }}" style="text-decoration: none; color: inherit;">
                <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 14px; background: #FFFFFF; transition: all 0.2s ease; height: 100%;" onmouseover="this.style.borderColor='var(--navy)'" onmouseout="this.style.borderColor='var(--border-color)'">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span class="badge badge-saffron">Practical 2</span>
                        <span style="font-size: 12px; color: var(--text-muted);">HTML & CSS</span>
                    </div>
                    <div style="font-weight: 700; font-size: 14px; color: var(--navy); margin-bottom: 4px;">Tricolor Layout & Profiles</div>
                    <div style="font-size: 12.5px; color: var(--text-muted);">CSS box model, Indian Flag theme, profile cards, and responsive navigation.</div>
                </div>
            </a>

            <!-- Practical 3 (Railway) -->
            <a href="{{ route('railway.index') }}" style="text-decoration: none; color: inherit;">
                <div style="border: 2px solid var(--navy); border-radius: 8px; padding: 14px; background: #EFF6FF; transition: all 0.2s ease; height: 100%;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span class="badge badge-green">Practical 3 (Core)</span>
                        <span style="font-size: 12px; color: var(--navy); font-weight: 700;">★ Primary Portal</span>
                    </div>
                    <div style="font-weight: 800; font-size: 14px; color: var(--navy); margin-bottom: 4px;">Indian Railways Reservation</div>
                    <div style="font-size: 12.5px; color: #1E3A8A;">Ticket booking form, dynamic fare calculation, multi-system routing, and 500+ records.</div>
                </div>
            </a>

            <!-- Practical 4 (Calculator) -->
            <a href="{{ route('practicals.p4') }}" style="text-decoration: none; color: inherit;">
                <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 14px; background: #FFFFFF; transition: all 0.2s ease; height: 100%;" onmouseover="this.style.borderColor='var(--navy)'" onmouseout="this.style.borderColor='var(--border-color)'">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span class="badge badge-navy">Practical 4</span>
                        <span style="font-size: 12px; color: var(--text-muted);">JS Event Engine</span>
                    </div>
                    <div style="font-weight: 700; font-size: 14px; color: var(--navy); margin-bottom: 4px;">Interactive Calculator</div>
                    <div style="font-size: 12.5px; color: var(--text-muted);">Dual input handling (buttons & physical keyboard), arithmetic parser, and themes.</div>
                </div>
            </a>

            <!-- Practical 7 -->
            <a href="{{ route('practicals.p7') }}" style="text-decoration: none; color: inherit;">
                <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 14px; background: #FFFFFF; transition: all 0.2s ease; height: 100%;" onmouseover="this.style.borderColor='var(--navy)'" onmouseout="this.style.borderColor='var(--border-color)'">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span class="badge badge-saffron">Practical 7</span>
                        <span style="font-size: 12px; color: var(--text-muted);">Forms & Validation</span>
                    </div>
                    <div style="font-weight: 700; font-size: 14px; color: var(--navy); margin-bottom: 4px;">Student Academic & Project Form</div>
                    <div style="font-size: 12.5px; color: var(--text-muted);">Comprehensive registration form collecting enrollment, tech stack, and semester.</div>
                </div>
            </a>

            <!-- PHP Practicals Hub -->
            <a href="{{ route('php.index') }}" style="text-decoration: none; color: inherit;">
                <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 14px; background: #FFFFFF; transition: all 0.2s ease; height: 100%;" onmouseover="this.style.borderColor='var(--navy)'" onmouseout="this.style.borderColor='var(--border-color)'">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span class="badge badge-admin">PHP Suite 9–12</span>
                        <span style="font-size: 12px; color: var(--text-muted);">PHP & Database</span>
                    </div>
                    <div style="font-weight: 700; font-size: 14px; color: var(--navy); margin-bottom: 4px;">PHP Practicals & CRUD API</div>
                    <div style="font-size: 12.5px; color: var(--text-muted);">All 10 PHP exercises: 9.1-9.3, 10.1-10.2, 11.1-11.4, Practical 12 MySQL CRUD & Explorer.</div>
                </div>
            </a>
        </div>
    </div>

</div>
@endsection
